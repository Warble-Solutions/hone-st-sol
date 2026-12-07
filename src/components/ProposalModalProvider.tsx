'use client';

import React, { createContext, useContext, useState } from 'react';
import ProposalModal from './ProposalModal';

interface ProposalModalContextValue {
  openProposalModal: (serviceSlug?: string) => void;
  closeProposalModal: () => void;
}

const ProposalModalContext = createContext<ProposalModalContextValue>({
  openProposalModal: () => {},
  closeProposalModal: () => {},
});

export function useProposalModal() {
  return useContext(ProposalModalContext);
}

export default function ProposalModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceSlug, setServiceSlug] = useState<string | undefined>(undefined);

  const openProposalModal = (slug?: string) => {
    setServiceSlug(slug);
    setIsOpen(true);
  };

  const closeProposalModal = () => {
    setIsOpen(false);
  };

  return (
    <ProposalModalContext.Provider value={{ openProposalModal, closeProposalModal }}>
      {children}
      <ProposalModal
        isOpen={isOpen}
        initialServiceSlug={serviceSlug}
        onClose={closeProposalModal}
      />
    </ProposalModalContext.Provider>
  );
}
