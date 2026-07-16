export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 1.5c.5 0 .9.4.9.9v6.05l4.28-4.28a.9.9 0 0 1 1.27 1.27l-4.28 4.28h6.05a.9.9 0 1 1 0 1.8h-6.05l4.28 4.28a.9.9 0 0 1-1.27 1.27l-4.28-4.28v6.05a.9.9 0 1 1-1.8 0v-6.05l-4.28 4.28a.9.9 0 0 1-1.27-1.27l4.28-4.28H3.6a.9.9 0 1 1 0-1.8h6.05L5.37 5.44a.9.9 0 0 1 1.27-1.27l4.28 4.28V2.4c0-.5.4-.9.9-.9z" />
    </svg>
  );
}
