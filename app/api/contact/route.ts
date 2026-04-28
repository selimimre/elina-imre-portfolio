import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

export async function POST(req: Request) {
  try {
    const { name, email, type, message } = await req.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const toEmail = process.env.CONTACT_TO_EMAIL
    const apiKey = process.env.RESEND_API_KEY
    const fromName = process.env.CONTACT_FROM_NAME ?? 'elinaimre.com'

    if (!toEmail || !apiKey) {
      console.error('Missing CONTACT_TO_EMAIL or RESEND_API_KEY env vars')
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 })
    }

    // Lazy import so Resend is not instantiated at build time
    const { Resend } = await import('resend')
    const resend = new Resend(apiKey)

    await resend.emails.send({
      from: `${fromName} <onboarding@resend.dev>`,
      to: toEmail,
      reply_to: email,
      subject: `New lead from elinaimre.com${type ? ` — ${type}` : ''}`,
      html: `
        <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
          <h2 style="color: #ed6a5a; margin: 0 0 24px;">New project enquiry</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #888; font-size: 13px; width: 100px;">Name</td>
              <td style="padding: 10px 0; font-weight: 600; font-size: 15px;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #888; font-size: 13px;">Email</td>
              <td style="padding: 10px 0; font-size: 15px;">
                <a href="mailto:${escapeHtml(email)}" style="color: #5ca4a9;">${escapeHtml(email)}</a>
              </td>
            </tr>
            ${type ? `<tr>
              <td style="padding: 10px 0; color: #888; font-size: 13px;">Project type</td>
              <td style="padding: 10px 0; font-size: 15px;">${escapeHtml(type)}</td>
            </tr>` : ''}
          </table>
          <div style="margin-top: 20px; padding: 16px; background: #f5f5f0; border-radius: 8px; border-left: 3px solid #ed6a5a;">
            <p style="margin: 0 0 8px; color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Message</p>
            <p style="margin: 0; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
          <p style="margin-top: 20px; color: #aaa; font-size: 12px;">
            Sent via elinaimre.com — reply directly to this email to respond to ${escapeHtml(name)}.
          </p>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact form error:', err)
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}

function escapeHtml(str: string) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}
