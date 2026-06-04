// utils/formatDate.ts
//
// PURPOSE: A "util" is a plain helper function — input goes in, output comes out.
// No React, no state, no UI. Easy to reuse and easy to reason about.
//
// Usage:
//   import { formatDate } from '@/utils/formatDate';
//   formatDate(new Date()); // -> "Jun 4, 2026"

export function formatDate(date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// Another small helper, just to show a file can export several functions.
export function capitalize(text) {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}
