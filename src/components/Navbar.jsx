import { useState } from 'react';
import { Menu, X, Calendar, Feather } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#', active: true },
  { label: 'Our Story', href: '#about' },
  { label: 'Menu', href: '#services' },
  { label: 'Visit', href: '#visit' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Fixed navbar */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          backgroundColor: 'oklch(98% 0.015 75 / 0.92)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(0,0,0,0.05)',
        }}
      >
        <div
          style={{
            maxWidth: '80rem',
            margin: '0 auto',
            paddingLeft: '1rem',
            paddingRight: '1rem',
            height: '4.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          {/* Desktop nav links – left */}
          <div
            className="hidden md:flex"
            style={{ flex: 1, alignItems: 'center', gap: '1.5rem' }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  fontSize: '0.875rem',
                  fontFamily: 'var(--font-sans)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  padding: link.active ? '0.5rem 1rem' : undefined,
                  borderRadius: link.active ? '9999px' : undefined,
                  backgroundColor: link.active ? 'oklch(95% 0.02 75)' : undefined,
                  color: link.active ? 'oklch(55% 0.1 50)' : 'oklch(25% 0.03 50 / 0.75)',
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Logo – center */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.375rem',
              flexShrink: 0,
            }}
          >
            <span
              className="font-newsreader"
              style={{ fontSize: '1.125rem', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}
            >
              Empire Owl Salon
            </span>
            <Feather
              size={18}
              style={{ color: 'oklch(55% 0.1 50 / 0.7)', marginLeft: '-2px' }}
              strokeWidth={1.5}
            />
          </div>

          {/* Desktop CTA – right */}
          <div
            className="hidden md:flex"
            style={{ flex: 1, justifyContent: 'flex-end' }}
          >
            <a
              href="#book"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: 'oklch(95% 0.02 75)',
                color: 'oklch(25% 0.03 50)',
                padding: '0.625rem 1.25rem',
                borderRadius: '9999px',
                fontSize: '0.875rem',
                fontWeight: 500,
                fontFamily: 'var(--font-sans)',
                textDecoration: 'none',
                transition: 'background-color 0.2s',
              }}
            >
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'white',
                  borderRadius: '9999px',
                  width: '1.5rem',
                  height: '1.5rem',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
                }}
              >
                <Calendar size={14} strokeWidth={1.5} />
              </span>
              Book Your Chair
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{
              padding: '0.5rem',
              color: 'oklch(25% 0.03 50)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            {menuOpen
              ? <X size={24} strokeWidth={1.5} />
              : <Menu size={24} strokeWidth={1.5} />
            }
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="md:hidden"
          style={{
            position: 'fixed',
            inset: 0,
            top: '4.5rem',
            zIndex: 40,
            backgroundColor: 'oklch(98% 0.015 75)',
            padding: '1.5rem 1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            overflowY: 'auto',
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                fontSize: '1.125rem',
                padding: '0.875rem 1rem',
                borderRadius: '0.875rem',
                fontFamily: 'var(--font-sans)',
                textDecoration: 'none',
                transition: 'background-color 0.2s',
                color: link.active ? 'oklch(55% 0.1 50)' : 'oklch(25% 0.03 50 / 0.8)',
                backgroundColor: link.active ? 'oklch(95% 0.02 75)' : 'transparent',
              }}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#book"
            onClick={() => setMenuOpen(false)}
            style={{
              marginTop: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              backgroundColor: 'oklch(55% 0.1 50)',
              color: 'white',
              padding: '0.875rem 1.25rem',
              borderRadius: '9999px',
              fontSize: '0.875rem',
              fontWeight: 600,
              fontFamily: 'var(--font-sans)',
              textDecoration: 'none',
            }}
          >
            <Calendar size={16} strokeWidth={1.5} />
            Book Your Chair
          </a>
        </div>
      )}
    </>
  );
}
