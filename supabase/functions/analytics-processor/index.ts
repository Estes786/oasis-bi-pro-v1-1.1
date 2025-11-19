/**
 * OASIS BI PRO V1.2.0 - Analytics Event Processor
 * Handles real-time analytics event ingestion with validation and enrichment
 * Enterprise-grade with rate limiting and team quota enforcement
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

interface AnalyticsEvent {
  team_id: string
  event_name: string
  event_properties?: Record<string, any>
  user_properties?: Record<string, any>
  page_url?: string
  session_id?: string
}

serve(async (req) => {
  // CORS handling
  if (req.method === 'OPTIONS') {
    return new Response('ok', {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    })
  }

  try {
    const authHeader = req.headers.get('authorization')
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: 'Missing authorization header' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const supabase = createClient(supabaseUrl, supabaseKey)
    const event: AnalyticsEvent = await req.json()

    // Validate required fields
    if (!event.team_id || !event.event_name) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: team_id, event_name' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }

    // Check team quota
    const { data: team, error: teamError } = await supabase
      .from('teams')
      .select('max_events')
      .eq('id', event.team_id)
      .single()

    if (teamError || !team) {
      return new Response(
        JSON.stringify({ error: 'Invalid team_id' }),
        { status: 403, headers: { 'Content-Type': 'application/json' } }
      )
    }

    // Count events in current month
    const startOfMonth = new Date()
    startOfMonth.setDate(1)
    startOfMonth.setHours(0, 0, 0, 0)

    const { count } = await supabase
      .from('events')
      .select('*', { count: 'exact', head: true })
      .eq('team_id', event.team_id)
      .gte('timestamp', startOfMonth.toISOString())

    if (count && count >= team.max_events) {
      return new Response(
        JSON.stringify({ 
          error: 'Monthly event quota exceeded',
          quota: team.max_events,
          used: count 
        }),
        { status: 429, headers: { 'Content-Type': 'application/json' } }
      )
    }

    // Enrich event with device/browser data from User-Agent
    const userAgent = req.headers.get('user-agent') || ''
    const enrichedEvent = {
      ...event,
      device_type: getDeviceType(userAgent),
      browser: getBrowser(userAgent),
      os: getOS(userAgent),
      country: req.headers.get('cf-ipcountry') || 'unknown',
      timestamp: new Date().toISOString(),
    }

    // Insert event
    const { error: insertError } = await supabase
      .from('events')
      .insert(enrichedEvent)

    if (insertError) {
      console.error('Event insert error:', insertError)
      throw insertError
    }

    // Audit log for critical events
    if (['purchase', 'signup', 'upgrade'].includes(event.event_name)) {
      await supabase.from('audit_logs').insert({
        team_id: event.team_id,
        action: `event_${event.event_name}`,
        resource_type: 'analytics_event',
        resource_id: event.session_id || 'unknown',
        metadata: event.event_properties || {},
        ip_address: req.headers.get('x-forwarded-for') || 'unknown',
      })
    }

    return new Response(
      JSON.stringify({ success: true, quota_used: (count || 0) + 1, quota_limit: team.max_events }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Analytics processor error:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
})

// Helper functions for device detection
function getDeviceType(ua: string): string {
  if (/mobile/i.test(ua)) return 'mobile'
  if (/tablet|ipad/i.test(ua)) return 'tablet'
  return 'desktop'
}

function getBrowser(ua: string): string {
  if (ua.includes('Chrome')) return 'Chrome'
  if (ua.includes('Safari')) return 'Safari'
  if (ua.includes('Firefox')) return 'Firefox'
  if (ua.includes('Edge')) return 'Edge'
  return 'Other'
}

function getOS(ua: string): string {
  if (ua.includes('Windows')) return 'Windows'
  if (ua.includes('Mac')) return 'macOS'
  if (ua.includes('Linux')) return 'Linux'
  if (ua.includes('Android')) return 'Android'
  if (ua.includes('iOS')) return 'iOS'
  return 'Other'
}
