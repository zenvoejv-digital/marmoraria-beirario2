type P = { className?: string }
export const ArrowRight = ({ className = '' }: P) => (
  <svg className={className} width="22" height="10" viewBox="0 0 22 10" fill="none" aria-hidden="true">
    <path d="M0 5h20M16 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
  </svg>
)
export const ArrowLeft = ({ className = '' }: P) => (
  <svg className={className} width="22" height="10" viewBox="0 0 22 10" fill="none" aria-hidden="true">
    <path d="M22 5H2M6 1L2 5l4 4" stroke="currentColor" strokeWidth="1" />
  </svg>
)
export const Plus = ({ className = '' }: P) => (
  <svg className={className} width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M7 0v14M0 7h14" stroke="currentColor" strokeWidth="1" />
  </svg>
)
export const Close = ({ className = '' }: P) => (
  <svg className={className} width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
    <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1" />
  </svg>
)
export const WhatsApp = ({ className = '' }: P) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.7Z"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    <path
      d="M9 8.3c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.4.7 1.4 1.9 2.8 2.4.2.1.4 0 .5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .5-.2 1.3-1 1.7-.7.3-1.6.4-3.2-.3-2-.9-3.4-2.9-3.8-3.6-.4-.7-.8-1.7-.5-2.6.1-.5.2-.9.3-1.3Z"
      fill="currentColor"
    />
  </svg>
)
export const Instagram = ({ className = '' }: P) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.1" />
    <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.1" />
    <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" />
  </svg>
)
