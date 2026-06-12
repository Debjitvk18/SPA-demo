import { Scissors } from 'lucide-react';

export default function FloatingCTA() {
  return (
    <a
      id="book"
      href="#"
      style={{
        position: 'fixed',
        bottom: '1.25rem',
        right: '1.25rem',
        zIndex: 50,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        backgroundColor: 'oklch(55% 0.1 50)',
        color: 'white',
        padding: '0.75rem 1.25rem',
        borderRadius: '0.875rem',
        fontSize: '0.8rem',
        fontWeight: 600,
        fontFamily: 'var(--font-sans)',
        letterSpacing: '0.01em',
        textDecoration: 'none',
        boxShadow: '0 8px 24px oklch(55% 0.1 50 / 0.4)',
        border: '1px solid oklch(55% 0.1 50 / 0.3)',
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 12px 32px oklch(55% 0.1 50 / 0.45)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 8px 24px oklch(55% 0.1 50 / 0.4)';
      }}
    >
      <Scissors size={15} strokeWidth={1.5} />
      Book a Chair
    </a>
  );
}
