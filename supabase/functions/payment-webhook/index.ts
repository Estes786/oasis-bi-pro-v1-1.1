/**
 * OASIS BI PRO V1.2.0 - Payment Webhook Handler
 * Handles Midtrans payment notifications and updates subscription status
 * Enterprise-grade with audit logging and security verification
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0'
import { createHmac } from 'https://deno.land/std@0.168.0/node/crypto.ts'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const midtransServerKey = Deno.env.get('MIDTRANS_SERVER_KEY')!

interface MidtransNotification {
  transaction_status: string
  order_id: string
  gross_amount: string
  payment_type: string
  transaction_time: string
  signature_key: string
  status_code: string
  fraud_status?: string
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
    const notification: MidtransNotification = await req.json()
    
    // Verify Midtrans signature for security
    const { order_id, status_code, gross_amount } = notification
    const signatureString = order_id + status_code + gross_amount + midtransServerKey
    const calculatedSignature = createHmac('sha512', signatureString).digest('hex')
    
    if (calculatedSignature !== notification.signature_key) {
      console.error('Invalid signature detected!')
      return new Response(
        JSON.stringify({ error: 'Invalid signature' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const supabase = createClient(supabaseUrl, supabaseKey)
    
    // Determine payment status
    let paymentStatus = 'pending'
    const transactionStatus = notification.transaction_status
    const fraudStatus = notification.fraud_status
    
    if (transactionStatus === 'capture' || transactionStatus === 'settlement') {
      if (fraudStatus === 'accept' || !fraudStatus) {
        paymentStatus = 'completed'
      }
    } else if (transactionStatus === 'pending') {
      paymentStatus = 'pending'
    } else if (transactionStatus === 'deny' || transactionStatus === 'cancel' || transactionStatus === 'expire') {
      paymentStatus = 'failed'
    }

    // Update payment record
    const { error: paymentError } = await supabase
      .from('payments')
      .update({
        status: paymentStatus,
        payment_method: notification.payment_type,
        updated_at: new Date().toISOString(),
      })
      .eq('transaction_id', order_id)

    if (paymentError) {
      console.error('Payment update error:', paymentError)
      throw paymentError
    }

    // If payment successful, activate subscription
    if (paymentStatus === 'completed') {
      const { data: payment } = await supabase
        .from('payments')
        .select('subscription_id, team_id')
        .eq('transaction_id', order_id)
        .single()

      if (payment) {
        // Activate subscription
        const { error: subError } = await supabase
          .from('subscriptions')
          .update({
            status: 'active',
            updated_at: new Date().toISOString(),
          })
          .eq('id', payment.subscription_id)

        if (subError) console.error('Subscription activation error:', subError)

        // Audit log
        await supabase.from('audit_logs').insert({
          team_id: payment.team_id,
          action: 'payment_completed',
          resource_type: 'payment',
          resource_id: order_id,
          metadata: { 
            amount: notification.gross_amount,
            payment_type: notification.payment_type 
          },
          ip_address: req.headers.get('x-forwarded-for') || 'unknown',
        })
      }
    }

    return new Response(
      JSON.stringify({ success: true, status: paymentStatus }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Webhook error:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
})
