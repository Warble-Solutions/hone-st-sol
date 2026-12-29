import React from 'react';

const DEVANAGARI_RUN = /([\u0900-\u097F]+(?:[\s\u200C\u200D]+[\u0900-\u097F]+)*)/;

/**
 * Marks Devanagari runs with lang="hi" so the :lang(hi) rule in globals.css can
 * drop letter-spacing, which would otherwise split the joined headline stroke.
 */
export default function HindiText({ children }: { children: string }) {
  return (
    <>
      {children.split(DEVANAGARI_RUN).map((part, idx) =>
        idx % 2 === 1 ? (
          <span key={idx} lang="hi">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}
