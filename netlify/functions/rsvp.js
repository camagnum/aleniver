import { createClient } from '@supabase/supabase-js'
import sgMail from '@sendgrid/mail'

const supabaseUrl = process.env.SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY
const supabase = createClient(supabaseUrl, supabaseKey)

sgMail.setApiKey(process.env.SENDGRID_API_KEY)

export async function handler(event, context) {
  try {
    const data = JSON.parse(event.body)
    const { name, email, phone, address, selectedEvents } = data

    // Salvar no Supabase
    await supabase.from('rsvps').insert([{ name, email, phone, address, selected_events: selectedEvents }])

    // Enviar e-mail
    const msg = {
      to: email,
      from: process.env.SENDGRID_FROM,
      subject: `Convite - Aniversário da Alê 🎉`,
      html: `<h1>Olá, ${name}!</h1>
      <p>Você confirmou presença nos seguintes eventos:</p>
      <ul>${selectedEvents.map(ev => `<li>${ev}</li>`).join('')}</ul>
      <p>Estamos ansiosos para te ver!</p>`
    }

    await sgMail.send(msg)

    return { statusCode: 200, body: JSON.stringify({ success: true }) }
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ success: false, error: err.message }) }
  }
}