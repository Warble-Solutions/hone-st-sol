import { NextResponse } from 'next/server';
import { getProgramBySlug } from '@/data/programs';

interface BookingPayload {
  programSlug: string;
  eventDate: string;
  ticketsCount: number;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  pinCode: string;
  notes?: string;
}

function generateBookingRef(): string {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `HST-${year}-${rand}`;
}

async function persistToSupabase(record: Record<string, unknown>): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;

  const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/program_bookings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(record),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase insert failed (${res.status}): ${errText}`);
  }
  return true;
}

async function sendConfirmationEmails(record: {
  booking_ref: string;
  program_title: string;
  event_date: string;
  tickets_count: number;
  full_name: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  venue: string;
  timeSlot: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const from = process.env.EMAIL_FROM || 'Hone ST Solutions <bookings@honestsol.com>';
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || 'support@honestsol.com';

  // Attendee confirmation
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from,
      to: [record.email],
      subject: `Registration Confirmed: ${record.program_title} (${record.booking_ref})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">
          <h2 style="color: #e16922;">Registration Confirmed</h2>
          <p>Namaste <strong>${record.full_name}</strong>,</p>
          <p>Your registration with <strong>Hone ST Solutions</strong> is confirmed:</p>
          <ul style="line-height: 1.8;">
            <li><strong>Booking Reference:</strong> ${record.booking_ref}</li>
            <li><strong>Program:</strong> ${record.program_title}</li>
            <li><strong>Date:</strong> ${record.event_date} (${record.timeSlot})</li>
            <li><strong>Seats Reserved:</strong> ${record.tickets_count}</li>
            <li><strong>Venue:</strong> ${record.venue}</li>
          </ul>
          <p>For assistance, call +91 98240 04696 / +91 96240 04696 or reply to support@honestsol.com.</p>
        </div>
      `,
    }),
  });

  // Admin notification
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from,
      to: [adminEmail],
      subject: `New Program Registration: ${record.program_title} (${record.full_name})`,
      html: `
        <p><strong>Ref:</strong> ${record.booking_ref}</p>
        <p><strong>Program:</strong> ${record.program_title}</p>
        <p><strong>Date:</strong> ${record.event_date}</p>
        <p><strong>Seats:</strong> ${record.tickets_count}</p>
        <p><strong>Attendee:</strong> ${record.full_name} (${record.email} | ${record.phone})</p>
        <p><strong>Location:</strong> ${record.city}, ${record.state}</p>
      `,
    }),
  });

  return true;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<BookingPayload>;

    if (
      !body.programSlug ||
      !body.eventDate ||
      !body.fullName?.trim() ||
      !body.email?.trim() ||
      !body.phone?.trim()
    ) {
      return NextResponse.json(
        { error: 'Please complete all required registration fields' },
        { status: 400 }
      );
    }

    const ticketsCount = Math.min(10, Math.max(1, Number(body.ticketsCount) || 1));
    const program = getProgramBySlug(body.programSlug);
    const bookingRef = generateBookingRef();
    const amountInr = program.isFree ? 0 : program.priceInr * ticketsCount;

    const dbRecord = {
      booking_ref: bookingRef,
      program_slug: program.slug,
      program_title: program.title,
      event_date: body.eventDate,
      tickets_count: ticketsCount,
      full_name: body.fullName.trim(),
      email: body.email.trim().toLowerCase(),
      phone: body.phone.trim(),
      city: (body.city || '').trim() || 'Ahmedabad',
      state: (body.state || '').trim() || 'Gujarat',
      pin_code: (body.pinCode || '').trim() || '380051',
      notes: (body.notes || '').trim() || null,
      amount_inr: amountInr,
      payment_status: program.isFree ? 'free' : 'pending',
      status: 'confirmed',
    };

    let storedInSupabase = false;
    let emailSent = false;

    try {
      storedInSupabase = await persistToSupabase(dbRecord);
    } catch (dbErr) {
      console.error('[bookings] Supabase error:', dbErr);
    }

    try {
      emailSent = await sendConfirmationEmails({
        ...dbRecord,
        venue: program.venue,
        timeSlot: program.timeSlot,
      });
    } catch (mailErr) {
      console.error('[bookings] Resend error:', mailErr);
    }

    return NextResponse.json({
      success: true,
      bookingRef,
      programTitle: program.title,
      eventDate: body.eventDate,
      timeSlot: program.timeSlot,
      venue: program.venue,
      ticketsCount,
      isFree: program.isFree,
      amountInr,
      storedInSupabase,
      emailSent,
    });
  } catch (err) {
    console.error('[bookings] Request error:', err);
    return NextResponse.json(
      { error: 'Unable to process registration right now. Please try again.' },
      { status: 500 }
    );
  }
}
