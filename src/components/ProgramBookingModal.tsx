'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Calendar,
  Clock,
  Users,
  MapPin,
  CheckCircle2,
  Loader2,
  Ticket,
  Phone,
} from 'lucide-react';
import {
  PROGRAMS_CATALOG,
  getProgramBySlug,
  getUpcomingDatesForProgram,
} from '@/data/programs';
import { SITE_CONFIG } from '@/lib/site-config';

interface BookingModalProps {
  isOpen: boolean;
  initialProgramSlug: string;
  onClose: () => void;
}

interface BookingResult {
  bookingRef: string;
  programTitle: string;
  eventDate: string;
  timeSlot: string;
  venue: string;
  ticketsCount: number;
  isFree: boolean;
  amountInr: number;
}

export default function ProgramBookingModal({
  isOpen,
  initialProgramSlug,
  onClose,
}: BookingModalProps) {
  const [selectedSlug, setSelectedSlug] = useState(initialProgramSlug);
  const program = useMemo(() => getProgramBySlug(selectedSlug), [selectedSlug]);
  const upcomingDates = useMemo(
    () => getUpcomingDatesForProgram(program.dateRule, 12),
    [program.dateRule]
  );

  const [eventDate, setEventDate] = useState('');
  const [ticketsCount, setTicketsCount] = useState(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Ahmedabad');
  const [stateName, setStateName] = useState('Gujarat');
  const [pinCode, setPinCode] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState<BookingResult | null>(null);

  useEffect(() => {
    setSelectedSlug(initialProgramSlug);
    setConfirmation(null);
    setErrorMsg('');
  }, [initialProgramSlug, isOpen]);

  useEffect(() => {
    if (upcomingDates.length > 0) {
      setEventDate(upcomingDates[0]);
    }
  }, [upcomingDates]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          programSlug: program.slug,
          eventDate,
          ticketsCount,
          fullName,
          email,
          phone,
          city,
          state: stateName,
          pinCode,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Registration failed');
      }
      setConfirmation(data);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to complete registration right now'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-950/65 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Top Modal Header */}
        <div className="px-6 sm:px-8 py-5 bg-slate-950 text-white flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#e16922] text-white text-[10px] font-display font-extrabold uppercase tracking-wider">
                {program.isFree ? 'Free Registration' : `INR ${program.priceInr}`}
              </span>
              <span className="text-xs font-semibold text-[#28c2ff]">{program.category}</span>
            </div>
            <h2
              id="booking-modal-title"
              className="text-xl sm:text-2xl font-display font-black leading-snug"
            >
              Program Registration
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="Close registration modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {confirmation ? (
            <div className="py-4 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                  Seat Reserved
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-950">
                  Registration Confirmed
                </h3>
                <p className="text-sm text-slate-600">
                  Booking Reference:{' '}
                  <strong className="font-mono text-[#e16922] bg-[#fef4ee] px-2.5 py-1 rounded-md">
                    {confirmation.bookingRef}
                  </strong>
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 text-left space-y-2.5 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-slate-500">Program</span>
                  <strong className="text-slate-950 text-right">{confirmation.programTitle}</strong>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500">Date &amp; Time</span>
                  <strong className="text-slate-950 text-right">
                    {confirmation.eventDate} &bull; {confirmation.timeSlot}
                  </strong>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500">Seats Booked</span>
                  <strong className="text-slate-950">{confirmation.ticketsCount}</strong>
                </div>
                <div className="flex items-start justify-between gap-4 pt-2 border-t border-slate-200">
                  <span className="text-slate-500 shrink-0">Venue</span>
                  <span className="text-slate-800 font-medium text-right">{confirmation.venue}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={SITE_CONFIG.contact.phonesHref[0]}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#e16922]" />
                  <span>Need Help? {SITE_CONFIG.contact.phones[0]}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-7 py-3 rounded-full bg-[#e16922] hover:bg-[#c95919] text-white font-display font-bold text-xs uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Program Selector + Quick Info Card */}
              <div className="space-y-3">
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 block">
                  Select Program *
                </label>
                <select
                  value={selectedSlug}
                  onChange={(e) => setSelectedSlug(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                >
                  {PROGRAMS_CATALOG.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.title} ({p.isFree ? 'Free' : `INR ${p.priceInr}`})
                    </option>
                  ))}
                </select>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#0284c7] shrink-0" />
                    <span>
                      <strong>{program.schedule}:</strong> {program.timeSlot}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#e16922] shrink-0" />
                    <span>{program.audience}</span>
                  </div>
                  <div className="flex items-start gap-2 sm:col-span-2">
                    <MapPin className="w-4 h-4 text-[#e16922] shrink-0 mt-0.5" />
                    <span>{program.venue}</span>
                  </div>
                </div>
              </div>

              {/* Date & Seats Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#e16922]" />
                    <span>Preferred Session Date *</span>
                  </label>
                  <select
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                  >
                    {upcomingDates.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Ticket className="w-3.5 h-3.5 text-[#0284c7]" />
                    <span>Number of Seats (Tickets) *</span>
                  </label>
                  <select
                    required
                    value={ticketsCount}
                    onChange={(e) => setTicketsCount(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Seat' : 'Seats'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Attendee Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98240 04696"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                />
              </div>

              {/* City / State / Pin Code (Matches Live Site Booking Form) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1.5 block">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ahmedabad"
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1.5 block">State *</label>
                  <input
                    type="text"
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="Gujarat"
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 mb-1.5 block">Pin Code *</label>
                  <input
                    type="text"
                    required
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    placeholder="380051"
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 mb-1.5 block">
                  Notes / Organization (Optional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional note or company name"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#e16922]"
                />
              </div>

              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {errorMsg}
                </div>
              )}

              <div className="pt-1 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
                <div className="text-xs text-slate-500">
                  {program.isFree ? (
                    <span className="font-bold text-emerald-700">Free Entry &bull; Instant Seat Confirmation</span>
                  ) : (
                    <span className="font-bold text-slate-900">
                      Total: INR {program.priceInr * ticketsCount}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#e16922] hover:bg-[#c95919] disabled:opacity-60 text-white font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Confirming...</span>
                    </>
                  ) : (
                    <span>Confirm Registration</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
