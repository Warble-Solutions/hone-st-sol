'use client';

import React, { createContext, useContext, useState } from 'react';
import BrochureModal, { type BrochureId } from './BrochureModal';

interface BrochureModalContextValue {
  openBrochureModal: (brochureId: BrochureId) => void;
  closeBrochureModal: () => void;
}

const BrochureModalContext = createContext<BrochureModalContextValue>({
  openBrochureModal: () => {},
  closeBrochureModal: () => {},
});

export function useBrochureModal() {
  return useContext(BrochureModalContext);
}

export default function BrochureModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [brochureId, setBrochureId] = useState<BrochureId>('corporate');

  const openBrochureModal = (id: BrochureId) => {
    setBrochureId(id);
    setIsOpen(true);
  };

  const closeBrochureModal = () => {
    setIsOpen(false);
  };

  return (
    <BrochureModalContext.Provider value={{ openBrochureModal, closeBrochureModal }}>
      {children}
      <BrochureModal
        isOpen={isOpen}
        brochureId={brochureId}
        onClose={closeBrochureModal}
      />
    </BrochureModalContext.Provider>
  );
}
