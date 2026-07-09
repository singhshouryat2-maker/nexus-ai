import type { ReactNode } from "react";

/**
 * Monochrome brand wordmarks drawn as inline SVG + text — no external images.
 * Rendered with currentColor so they inherit hover/theme states.
 */

function Mark({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px] shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export type Brand = { name: string; logo: ReactNode };

export const BRANDS: Brand[] = [
  {
    name: "Google",
    logo: (
      <span className="flex items-center gap-2">
        <Mark>
          <path d="M12 10.2v3.9h5.5a4.7 4.7 0 0 1-2 3.1l3.2 2.5c1.9-1.8 3-4.4 3-7.4 0-.7-.1-1.4-.2-2.1H12z" />
          <path d="M6.3 13.7a5.8 5.8 0 0 1 0-3.7L3 7.4a9.9 9.9 0 0 0 0 8.9l3.3-2.6z" opacity=".7" />
          <path d="M12 6.6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.9 9.9 0 0 0 3 7.4l3.3 2.6A5.9 5.9 0 0 1 12 6.6z" opacity=".85" />
          <path d="M12 21.7c2.7 0 5-.9 6.7-2.4l-3.2-2.5c-.9.6-2.1 1-3.5 1a5.9 5.9 0 0 1-5.7-3.9L3 16.3a9.9 9.9 0 0 0 9 5.4z" opacity=".55" />
        </Mark>
        <span className="text-[17px] font-medium tracking-tight">Google</span>
      </span>
    ),
  },
  {
    name: "Stripe",
    logo: (
      <span className="flex items-center gap-2">
        <Mark>
          <path d="M11.6 9.6c0-.8.7-1.1 1.8-1.1 1.6 0 3.6.5 5.2 1.3V5.2A13.7 13.7 0 0 0 13.4 4C9.2 4 6.4 6.2 6.4 9.9c0 5.7 7.8 4.8 7.8 7.2 0 .9-.8 1.2-2 1.2-1.7 0-4-.7-5.7-1.7v4.7c2 .8 3.9 1.2 5.7 1.2 4.3 0 7.3-2.1 7.3-5.9 0-6.1-7.9-5-7.9-7z" />
        </Mark>
        <span className="text-[17px] font-semibold tracking-tight">Stripe</span>
      </span>
    ),
  },
  {
    name: "Vercel",
    logo: (
      <span className="flex items-center gap-2">
        <Mark>
          <path d="M12 3.5 22.5 21h-21L12 3.5z" />
        </Mark>
        <span className="text-[17px] font-semibold uppercase tracking-[0.08em]">
          Vercel
        </span>
      </span>
    ),
  },
  {
    name: "Linear",
    logo: (
      <span className="flex items-center gap-2">
        <Mark>
          <path d="M3.1 13.9 10.1 20.9A9 9 0 0 1 3.1 13.9zM3 11.5 12.5 21a9 9 0 0 0 2.3-.6L3.6 9.2A9 9 0 0 0 3 11.5zM4.3 7.6l12.1 12.1a9 9 0 0 0 1.6-1.2L5.5 6a9 9 0 0 0-1.2 1.6zM6.7 4.9A9 9 0 0 1 21 12a9 9 0 0 1-1.9 5.6L6.7 4.9z" />
        </Mark>
        <span className="text-[17px] font-medium tracking-tight">Linear</span>
      </span>
    ),
  },
  {
    name: "Meta",
    logo: (
      <span className="flex items-center gap-2">
        <Mark>
          <path d="M6.9 6.5C4.6 6.5 2.5 10 2.5 13.7c0 2.4 1.1 3.8 2.9 3.8 1.3 0 2.3-.7 4-3.3l1.5-2.3 1.3 2.2c1.8 3 2.9 3.4 4.2 3.4 1.8 0 3.1-1.5 3.1-4 0-3.9-2.2-7-4.6-7-1.4 0-2.6.8-4 2.8-1.4-2-2.6-2.8-4-2.8zm.2 2.3c.8 0 1.6.7 2.7 2.3l-1.2 1.9c-1.2 1.9-1.8 2.3-2.5 2.3-.8 0-1.2-.7-1.2-1.8 0-2.5 1.2-4.7 2.2-4.7zm7.7 0c1.1 0 2.4 2.1 2.4 4.8 0 1.2-.4 1.7-1 1.7-.7 0-1.1-.4-2.4-2.5l-1-1.7c1-1.6 1.4-2.3 2-2.3z" />
        </Mark>
        <span className="text-[17px] font-semibold tracking-tight">Meta</span>
      </span>
    ),
  },
  {
    name: "Notion",
    logo: (
      <span className="flex items-center gap-2">
        <Mark>
          <path d="M4.5 4.9 15 4.1c1.3-.1 1.6 0 2.4.6l3.3 2.3c.5.4.7.5.7 1v12.4c0 .9-.3 1.4-1.5 1.5l-12.2.7c-.9 0-1.3-.1-1.8-.7L3.4 18.7c-.5-.7-.7-1.2-.7-1.8V6.3c0-.7.3-1.3 1.8-1.4zm11 2.1-9.9.7c-.6.1-.8.4-.8.9v10.9c0 .5.2.8.8.7l10.2-.7c.6 0 .7-.4.7-.8V8c0-.4-.2-.7-.6-.9l-.4-.1zM7.9 9.5c0-.4.1-.6.5-.7l1.6-.1 4 6.1V9.4l-1.3-.2c0-.4.2-.6.6-.7l3-.2v9.5c-.4.2-.8.3-1.1.3-.6 0-.8-.2-1.2-.7L10 11.6v5.6l1.4.3s0 .7-.9.7l-2.5.1V9.7l-1-.1v-.1z" />
        </Mark>
        <span className="text-[17px] font-semibold tracking-tight">Notion</span>
      </span>
    ),
  },
  {
    name: "Figma",
    logo: (
      <span className="flex items-center gap-2">
        <Mark>
          <path d="M8.7 22a3 3 0 0 0 3-3v-3h-3a3 3 0 0 0 0 6z" opacity=".6" />
          <path d="M5.7 12.7a3 3 0 0 1 3-3h3v6h-3a3 3 0 0 1-3-3z" opacity=".75" />
          <path d="M5.7 5.9a3 3 0 0 1 3-3h3v6h-3a3 3 0 0 1-3-3z" opacity=".9" />
          <path d="M11.7 2.9h3a3 3 0 1 1 0 6h-3v-6z" />
          <path d="M18.3 12.7a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" opacity=".8" />
        </Mark>
        <span className="text-[17px] font-medium tracking-tight">Figma</span>
      </span>
    ),
  },
  {
    name: "Slack",
    logo: (
      <span className="flex items-center gap-2">
        <Mark>
          <path d="M9.2 2.5a1.9 1.9 0 0 0 0 3.8h1.9V4.4a1.9 1.9 0 0 0-1.9-1.9zM9.2 7.3H4.4a1.9 1.9 0 0 0 0 3.8h4.8a1.9 1.9 0 0 0 0-3.8z" opacity=".85" />
          <path d="M21.5 9.2a1.9 1.9 0 0 0-3.8 0v1.9h1.9a1.9 1.9 0 0 0 1.9-1.9zM16.7 9.2V4.4a1.9 1.9 0 0 0-3.8 0v4.8a1.9 1.9 0 0 0 3.8 0z" opacity=".65" />
          <path d="M14.8 21.5a1.9 1.9 0 0 0 0-3.8h-1.9v1.9c0 1 .8 1.9 1.9 1.9zM14.8 16.7h4.8a1.9 1.9 0 0 0 0-3.8h-4.8a1.9 1.9 0 0 0 0 3.8z" />
          <path d="M2.5 14.8a1.9 1.9 0 0 0 3.8 0v-1.9H4.4a1.9 1.9 0 0 0-1.9 1.9zM7.3 14.8v4.8a1.9 1.9 0 0 0 3.8 0v-4.8a1.9 1.9 0 0 0-3.8 0z" opacity=".75" />
        </Mark>
        <span className="text-[17px] font-semibold tracking-tight">Slack</span>
      </span>
    ),
  },
];
