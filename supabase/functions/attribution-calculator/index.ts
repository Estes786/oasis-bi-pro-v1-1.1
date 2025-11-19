/**
 * OASIS BI PRO V1.2.0 - Attribution Calculator
 * Calculates marketing attribution models (first-touch, last-touch, linear)
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', {
      headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' },
    })
  }

  try {
    const { team_id, session_id, model } = await req.json()
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Fetch user journey events
    const { data: journey } = await supabase
      .from('events')
      .select('*')
      .eq('team_id', team_id)
      .eq('session_id', session_id)
      .order('timestamp', { ascending: true })

    if (!journey || journey.length === 0) {
      return new Response(JSON.stringify({ error: 'No journey found' }), { status: 404 })
    }

    // Calculate attribution based on model
    const attribution = calculateAttribution(journey, model || 'last-touch')

    return new Response(JSON.stringify({ success: true, attribution }), { status: 200 })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 })
  }
})

function calculateAttribution(journey: any[], model: string) {
  const touchpoints = journey.filter(e => e.event_properties?.utm_source)

  if (touchpoints.length === 0) return { model, touchpoints: [] }

  if (model === 'first-touch') {
    return { model, credit: [{ source: touchpoints[0].event_properties.utm_source, weight: 1.0 }] }
  } else if (model === 'last-touch') {
    return { model, credit: [{ source: touchpoints[touchpoints.length - 1].event_properties.utm_source, weight: 1.0 }] }
  } else {
    // Linear attribution
    const weight = 1.0 / touchpoints.length
    return {
      model,
      credit: touchpoints.map(t => ({ source: t.event_properties.utm_source, weight })),
    }
  }
}
