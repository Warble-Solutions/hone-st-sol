'use client';

import React, { createContext, useContext, useState } from 'react';
import ProgramBookingModal from './ProgramBookingModal';

interface BookingModalContextValue {
  openBookingModal: (programSlug?: string) => void;
  closeBookingModal: () => void;
}

const BookingModalContext = createContext<BookingModalContextValue>({
  openBookingModal: () => {},
  closeBookingModal: () => {},
});

export function useBookingModal() {
  return useContext(BookingModalContext);
}

export default function BookingModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [programSlug, setProgramSlug] = useState('gita-chanting-children');

  const openBookingModal = (slug = 'gita-chanting-children') => {
    setProgramSlug(slug);
    setIsOpen(true);
  };

  const closeBookingModal = () => {
    setIsOpen(false);
  };

  return (
    <BookingModalContext.Provider value={{ openBookingModal, closeBookingModal }}>
      {children}
      <ProgramBookingModal
        isOpen={isOpen}
        initialProgramSlug={programSlug}
        onClose={closeBookingModal}
      />
    </BookingModalContext.Provider>
  );
}
