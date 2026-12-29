'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface NavDropdownProps {
  label: string;
  buttonClassName: string;
  /** Positioning classes for the panel wrapper, e.g. "left-0" */
  panelPositionClassName?: string;
  children: React.ReactNode;
}

/**
 * Desktop navigation dropdown. Opens on mouse hover, click, tap, and keyboard;
 * closes on Escape, outside click, link selection, or when focus leaves.
 */
export default function NavDropdown({
  label,
  buttonClassName,
  panelPositionClassName = 'left-0',
  children,
}: NavDropdownProps) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const open = hovered || pinned;

  const close = () => {
    setHovered(false);
    setPinned(false);
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (rootRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
      close();
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setHovered(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPinned(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setPinned((prev) => !prev)}
        className={buttonClassName}
      >
        <span>{label}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      <div
        id={panelId}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest('a')) close();
        }}
        className={`absolute top-full pt-2 transition-[opacity,visibility] duration-150 ${panelPositionClassName} ${
          open ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        {children}
      </div>
    </div>
  );
}
