export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="url(#veta-grad)" />
      <path
        d="M9 10.5l4.6 11h1.2l4.6-11h-2.4l-2.8 7.2-2.8-7.2H9z"
        fill="white"
      />
      <path d="M20.5 10.5h3.2v2h-3.2v-2z" fill="white" opacity="0.85" />
      <defs>
        <linearGradient id="veta-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#818cf8" />
          <stop offset="1" stopColor="#4f46e5" />
        </linearGradient>
      </defs>
    </svg>
  );
}
