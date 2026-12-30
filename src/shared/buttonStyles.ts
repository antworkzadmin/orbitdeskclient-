const SHARED_STYLE =
  "min-h-11 rounded-[10px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green disabled:opacity-60";

export const PRIMARY_BUTTON = `${SHARED_STYLE} bg-green px-5 text-surface hover:bg-green-dark`;
export const SECONDARY_BUTTON = `${SHARED_STYLE} border border-control-line bg-surface px-4 hover:bg-green-soft`;

// For small actions next to the text they change, such as Rename.
export const TEXT_BUTTON = `${SHARED_STYLE} text-green underline underline-offset-4 hover:text-green-dark`;
