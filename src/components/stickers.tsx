// Folk-art sticker drawings for the Paraíso homepage. All decorative.

type Props = React.ComponentProps<"svg">;

export function WingedHeart({ outline = false, ...props }: Props & { outline?: boolean }) {
  const wing = outline
    ? { fill: "none", stroke: "currentColor", strokeWidth: 3 }
    : { fill: "var(--color-blue)" };
  return (
    <svg viewBox="0 0 100 90" aria-hidden="true" {...props}>
      <path d="M28 44C14 36 4 38 0 30c8 0 12-4 6-10 10 2 16 6 24 16z" {...wing} />
      <path d="M72 44c14-8 24-6 28-14-8 0-12-4-6-10-10 2-16 6-24 16z" {...wing} />
      <path
        d="M50 82C20 62 14 44 24 32c9-11 22-7 26 3 4-10 17-14 26-3 10 12 4 30-26 50z"
        {...(outline
          ? { fill: "none", stroke: "currentColor", strokeWidth: 5 }
          : { fill: "var(--color-chile)" })}
      />
      {!outline && (
        <path
          d="M30 38c4-6 10-6 14-2"
          stroke="var(--color-sun)"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function SunStar(props: Props) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...props}>
      <path
        d="M50 2 56.7 24.9 74 8.4 68.4 31.6 91.6 26 75.1 43.3 98 50 75.1 56.7 91.6 74 68.4 68.4 74 91.6 56.7 75.1 50 98 43.3 75.1 26 91.6 31.6 68.4 8.4 74 24.9 56.7 2 50 24.9 43.3 8.4 26 31.6 31.6 26 8.4 43.3 24.9Z"
        fill="var(--color-sun)"
      />
      <circle cx="50" cy="50" r="18" fill="#f9a800" />
    </svg>
  );
}

export function ClayPot(props: Props) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...props}>
      <path
        d="M36 26c-6-7 6-11 0-20M50 24c-6-7 6-11 0-20M64 26c-6-7 6-11 0-20"
        stroke="#8b8b8b"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="14" cy="54" r="7" fill="none" stroke="#5c2d16" strokeWidth="5" />
      <circle cx="86" cy="54" r="7" fill="none" stroke="#5c2d16" strokeWidth="5" />
      <path d="M18 46h64c0 28-12 44-32 44S18 74 18 46z" fill="#7a3f22" />
      <rect x="12" y="38" width="76" height="12" rx="6" fill="#5c2d16" />
      <path
        d="M28 58c2 12 8 20 16 23"
        stroke="#a5603a"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Small inline icons that sit inside the manifesto text.
export function FlowerIcon(props: Props) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...props}>
      <path
        d="M50 30C40 10 10 8 12 30c2 14 22 18 36 20-14 2-30 10-26 24 6 14 22 2 28-14 6 16 22 28 28 14 4-14-12-22-26-24 14-2 34-6 36-20 2-22-28-20-38 0z"
        fill="var(--color-sun)"
      />
    </svg>
  );
}

export function PotIcon(props: Props) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...props}>
      <circle cx="14" cy="54" r="7" fill="none" stroke="var(--color-sun)" strokeWidth="6" />
      <circle cx="86" cy="54" r="7" fill="none" stroke="var(--color-sun)" strokeWidth="6" />
      <path d="M18 46h64c0 28-12 44-32 44S18 74 18 46z" fill="var(--color-sun)" />
      <rect x="12" y="38" width="76" height="12" rx="6" fill="var(--color-sun)" />
    </svg>
  );
}
