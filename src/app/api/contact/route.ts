import { NextResponse } from 'next/server';

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  organization?: string;
  subject: string;
  message: string;
  sourceSite?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactPayload>;

    if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: 'Please fill in your name, email, and message' },
        { status: 400 }
      );
    }

    const record = {
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      phone: (body.phone || '').trim() || null,
      organization: (body.organization || '').trim() || null,
      subject: (body.subject || 'General Enquiry').trim(),
      message: body.message.trim(),
      source_site: body.sourceSite || 'honestsol.com',
    };

    let storedInSupabase = false;
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (supabaseUrl && supabaseKey) {
      try {
        const res = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/contact_enquiries`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            Prefer: 'return=minimal',
          },
          body: JSON.stringify(record),
        });
        storedInSupabase = res.ok;
      } catch (e) {
        console.error('[contact] Supabase error:', e);
      }
    }

    let emailSent = false;
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      try {
        const from = process.env.EMAIL_FROM || 'Hone ST Solutions <bookings@honestsol.com>';
        const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || 'support@honestsol.com';
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${resendKey}`,
          },
          body: JSON.stringify({
            from,
            to: [adminEmail],
            reply_to: record.email,
            subject: `[${record.source_site}] ${record.subject} (${record.name})`,
            html: `
              <h3>New Website Enquiry</h3>
              <p><strong>Name:</strong> ${record.name}</p>
              <p><strong>Email:</strong> ${record.email}</p>
              <p><strong>Phone:</strong> ${record.phone || 'Not provided'}</p>
              <p><strong>Organization:</strong> ${record.organization || 'Not provided'}</p>
              <p><strong>Subject:</strong> ${record.subject}</p>
              <p><strong>Message:</strong><br/>${record.message.replace(/\n/g, '<br/>')}</p>
            `,
          }),
        });
        emailSent = res.ok;
      } catch (e) {
        console.error('[contact] Resend error:', e);
      }
    }

    return NextResponse.json({
      success: true,
      storedInSupabase,
      emailSent,
    });
  } catch (err) {
    console.error('[contact] Error:', err);
    return NextResponse.json(
      { error: 'Unable to submit enquiry right now' },
      { status: 500 }
    );
  }
}
