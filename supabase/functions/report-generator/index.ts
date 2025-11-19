/**
 * OASIS BI PRO V1.2.0 - Report Generator
 * Generates scheduled PDF/CSV reports from analytics data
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
    const { team_id, report_type, start_date, end_date } = await req.json()
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Fetch data based on report type
    const { data: events } = await supabase
      .from('events')
      .select('*')
      .eq('team_id', team_id)
      .gte('timestamp', start_date)
      .lte('timestamp', end_date)

    // Generate CSV report
    const csv = generateCSV(events || [])

    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="report-${Date.now()}.csv"`,
      },
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 })
  }
})

function generateCSV(events: any[]) {
  const headers = 'Event Name,Timestamp,Device,Browser,Country\n'
  const rows = events.map(e => 
    `${e.event_name},${e.timestamp},${e.device_type},${e.browser},${e.country}`
  ).join('\n')
  return headers + rows
}
