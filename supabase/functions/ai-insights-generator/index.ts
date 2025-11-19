/**
 * OASIS BI PRO V1.2.0 - AI Insights Generator
 * Generates actionable business insights from analytics data using AI
 * Revolutionary feature: Automatic anomaly detection and recommendations
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

interface InsightRequest {
  team_id: string
  time_range?: '24h' | '7d' | '30d'
  focus_area?: 'revenue' | 'traffic' | 'conversion' | 'all'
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
    const request: InsightRequest = await req.json()

    if (!request.team_id) {
      return new Response(
        JSON.stringify({ error: 'Missing team_id' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }

    // Calculate time range
    const timeRange = request.time_range || '7d'
    const hoursBack = timeRange === '24h' ? 24 : timeRange === '7d' ? 168 : 720
    const startTime = new Date(Date.now() - hoursBack * 60 * 60 * 1000).toISOString()

    // Fetch analytics data
    const { data: events, error: eventsError } = await supabase
      .from('events')
      .select('*')
      .eq('team_id', request.team_id)
      .gte('timestamp', startTime)
      .order('timestamp', { ascending: false })
      .limit(10000)

    if (eventsError) throw eventsError

    // Fetch revenue data
    const { data: revenue, error: revenueError } = await supabase
      .from('revenue')
      .select('*')
      .eq('team_id', request.team_id)
      .gte('timestamp', startTime)

    if (revenueError) throw revenueError

    // Generate insights using AI algorithms
    const insights = await generateInsights(events || [], revenue || [], request.focus_area)

    // Store insights in database
    const { error: insertError } = await supabase
      .from('ai_insights')
      .insert(
        insights.map(insight => ({
          team_id: request.team_id,
          insight_type: insight.type,
          title: insight.title,
          description: insight.description,
          confidence_score: insight.confidence,
          recommendations: insight.recommendations,
          metadata: insight.metadata,
        }))
      )

    if (insertError) console.error('Insight insert error:', insertError)

    // Audit log
    await supabase.from('audit_logs').insert({
      team_id: request.team_id,
      action: 'ai_insights_generated',
      resource_type: 'ai_insights',
      resource_id: insights.length.toString(),
      metadata: { time_range: timeRange, focus_area: request.focus_area, insights_count: insights.length },
      ip_address: req.headers.get('x-forwarded-for') || 'unknown',
    })

    return new Response(
      JSON.stringify({ success: true, insights, count: insights.length }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('AI insights error:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
})

// AI Insights Generation Logic
async function generateInsights(events: any[], revenue: any[], focusArea?: string) {
  const insights = []

  // Revenue Insights
  if (!focusArea || focusArea === 'revenue' || focusArea === 'all') {
    const revenueInsight = analyzeRevenue(revenue)
    if (revenueInsight) insights.push(revenueInsight)
  }

  // Traffic Insights
  if (!focusArea || focusArea === 'traffic' || focusArea === 'all') {
    const trafficInsight = analyzeTraffic(events)
    if (trafficInsight) insights.push(trafficInsight)
  }

  // Conversion Insights
  if (!focusArea || focusArea === 'conversion' || focusArea === 'all') {
    const conversionInsight = analyzeConversion(events)
    if (conversionInsight) insights.push(conversionInsight)
  }

  // Anomaly Detection
  const anomalies = detectAnomalies(events, revenue)
  insights.push(...anomalies)

  return insights
}

function analyzeRevenue(revenue: any[]) {
  if (revenue.length === 0) return null

  const totalRevenue = revenue.reduce((sum, r) => sum + (r.amount || 0), 0)
  const avgRevenue = totalRevenue / revenue.length

  // Detect revenue trend
  const midpoint = Math.floor(revenue.length / 2)
  const firstHalf = revenue.slice(0, midpoint).reduce((sum, r) => sum + (r.amount || 0), 0)
  const secondHalf = revenue.slice(midpoint).reduce((sum, r) => sum + (r.amount || 0), 0)
  const growth = ((secondHalf - firstHalf) / firstHalf) * 100

  return {
    type: 'revenue',
    title: growth > 10 ? 'Revenue Growth Detected' : 'Revenue Stable',
    description: `Total revenue: Rp ${totalRevenue.toLocaleString()}. ${
      growth > 10
        ? `Strong growth of ${growth.toFixed(1)}% detected!`
        : growth < -10
        ? `Decline of ${Math.abs(growth).toFixed(1)}% requires attention.`
        : 'Revenue is stable.'
    }`,
    confidence: 0.85,
    recommendations: growth > 10 
      ? ['Scale successful campaigns', 'Invest in customer retention']
      : growth < -10
      ? ['Review pricing strategy', 'Analyze churn reasons', 'Launch win-back campaigns']
      : ['Maintain current strategy', 'Test new acquisition channels'],
    metadata: { total_revenue: totalRevenue, growth_rate: growth },
  }
}

function analyzeTraffic(events: any[]) {
  if (events.length === 0) return null

  const pageViews = events.filter(e => e.event_name === 'page_view').length
  const uniqueSessions = new Set(events.map(e => e.session_id)).size

  // Device breakdown
  const devices = events.reduce((acc, e) => {
    acc[e.device_type] = (acc[e.device_type] || 0) + 1
    return acc
  }, {})

  const topDevice = Object.entries(devices).sort((a, b) => b[1] - a[1])[0]

  return {
    type: 'traffic',
    title: 'Traffic Pattern Analysis',
    description: `${pageViews.toLocaleString()} page views from ${uniqueSessions.toLocaleString()} unique sessions. Top device: ${topDevice?.[0]} (${((topDevice?.[1] / events.length) * 100).toFixed(1)}%)`,
    confidence: 0.90,
    recommendations: 
      topDevice?.[0] === 'mobile' 
        ? ['Optimize mobile UX', 'Implement mobile-first design', 'Test mobile checkout flow']
        : ['Improve desktop experience', 'Add desktop-specific features'],
    metadata: { page_views: pageViews, unique_sessions: uniqueSessions, device_breakdown: devices },
  }
}

function analyzeConversion(events: any[]) {
  const signups = events.filter(e => e.event_name === 'signup').length
  const purchases = events.filter(e => e.event_name === 'purchase').length
  const uniqueVisitors = new Set(events.map(e => e.session_id)).size

  if (uniqueVisitors === 0) return null

  const conversionRate = (purchases / uniqueVisitors) * 100
  const signupRate = (signups / uniqueVisitors) * 100

  return {
    type: 'conversion',
    title: conversionRate > 5 ? 'Strong Conversion Rate' : 'Conversion Optimization Needed',
    description: `Conversion rate: ${conversionRate.toFixed(2)}%. Signup rate: ${signupRate.toFixed(2)}%. ${
      conversionRate > 5 ? 'Excellent performance!' : 'There is room for improvement.'
    }`,
    confidence: 0.80,
    recommendations: 
      conversionRate > 5
        ? ['Scale traffic to this high-converting page', 'A/B test pricing tiers']
        : ['Improve value proposition', 'Reduce friction in checkout', 'Add social proof', 'Offer limited-time discounts'],
    metadata: { conversion_rate: conversionRate, signup_rate: signupRate },
  }
}

function detectAnomalies(events: any[], revenue: any[]) {
  const anomalies = []

  // Detect traffic spikes (simple threshold-based)
  const eventsByHour = events.reduce((acc, e) => {
    const hour = new Date(e.timestamp).getHours()
    acc[hour] = (acc[hour] || 0) + 1
    return acc
  }, {})

  const avgEventsPerHour = Object.values(eventsByHour).reduce((sum: number, val: number) => sum + val, 0) / 24
  const spikes = Object.entries(eventsByHour).filter(([_, count]) => count > avgEventsPerHour * 2)

  if (spikes.length > 0) {
    anomalies.push({
      type: 'anomaly',
      title: 'Traffic Spike Detected',
      description: `Unusual traffic spike detected at ${spikes.map(([h]) => `${h}:00`).join(', ')}. Volume ${((spikes[0][1] / avgEventsPerHour) * 100).toFixed(0)}% above average.`,
      confidence: 0.75,
      recommendations: ['Investigate traffic source', 'Check for bot activity', 'Ensure infrastructure can handle load'],
      metadata: { spike_hours: spikes.map(([h]) => h) },
    })
  }

  return anomalies
}
