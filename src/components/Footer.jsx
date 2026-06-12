import { Feather } from 'lucide-react';

function InstagramIcon({ style }) {
  return (
    <svg style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ style }) {
  return (
    <svg style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const salonLinks = ['Service Menu', 'Our Story', 'Client Notes', 'Style Guides'];

export default function Footer() {
  return (
    <footer
      style={{
        paddingTop: '4rem',
        paddingBottom: '2.5rem',
        backgroundColor: 'oklch(98% 0.015 75)',
        borderTop: '1px solid rgba(0,0,0,0.05)',
        marginTop: '2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glows */}
      <div
        style={{
          position: 'absolute',
          bottom: '-10rem',
          right: '-10rem',
          width: '24rem',
          height: '24rem',
          borderRadius: '9999px',
          backgroundColor: 'oklch(55% 0.1 50)',
          opacity: 0.04,
          filter: 'blur(100px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '-10rem',
          left: '-10rem',
          width: '24rem',
          height: '24rem',
          borderRadius: '9999px',
          backgroundColor: 'oklch(95% 0.02 75)',
          opacity: 0.5,
          filter: 'blur(100px)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '80rem',
          margin: '0 auto',
          paddingLeft: '1rem',
          paddingRight: '1rem',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Main footer grid */}
        <div
          style={{
            display: 'grid',
            gap: '2.5rem',
            gridTemplateColumns: '1fr',
            marginBottom: '3rem',
          }}
          className="sm:grid-cols-2 md:grid-cols-[5fr_2fr_2fr]"
        >
          {/* Brand column */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.375rem',
                marginBottom: '1rem',
              }}
            >
              <span
                className="font-newsreader"
                style={{ fontSize: '1.375rem', letterSpacing: '-0.02em' }}
              >
                Empire Owl Salon
              </span>
              <Feather
                size={18}
                style={{ color: 'oklch(55% 0.1 50 / 0.7)', marginLeft: '-2px' }}
                strokeWidth={1.5}
              />
            </div>
            <p
              style={{
                color: 'oklch(25% 0.03 50 / 0.65)',
                fontSize: '0.875rem',
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                maxWidth: '22rem',
                lineHeight: 1.65,
                marginBottom: '1.5rem',
              }}
            >
              Royal hair, wise hands, homestyle care. A highly rated independent
              salon in Langford, BC blending elevated cuts, color, and beauty details.
            </p>
            <div style={{ display: 'flex', gap: '0.625rem' }}>
              {[
                { label: 'Instagram', Icon: InstagramIcon },
                { label: 'Facebook', Icon: FacebookIcon },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  style={{
                    width: '2.5rem',
                    height: '2.5rem',
                    borderRadius: '9999px',
                    backgroundColor: 'oklch(95% 0.02 75)',
                    border: '1px solid oklch(90% 0.02 75)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'oklch(55% 0.1 50)',
                    textDecoration: 'none',
                    transition: 'background-color 0.2s, color 0.2s',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.backgroundColor = 'oklch(55% 0.1 50)';
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.backgroundColor = 'oklch(95% 0.02 75)';
                    e.currentTarget.style.color = 'oklch(55% 0.1 50)';
                  }}
                >
                  <Icon style={{ width: '1rem', height: '1rem' }} />
                </a>
              ))}
            </div>
          </div>

          {/* Salon links */}
          <div>
            <h4
              style={{
                fontWeight: 600,
                fontSize: '0.7rem',
                fontFamily: 'var(--font-sans)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'oklch(25% 0.03 50)',
                marginBottom: '1.125rem',
              }}
            >
              Salon
            </h4>
            <ul
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.875rem',
                listStyle: 'none',
              }}
            >
              {salonLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    style={{
                      fontSize: '0.875rem',
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 500,
                      color: 'oklch(25% 0.03 50 / 0.65)',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = 'oklch(55% 0.1 50)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'oklch(25% 0.03 50 / 0.65)'}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit info */}
          <div>
            <h4
              style={{
                fontWeight: 600,
                fontSize: '0.7rem',
                fontFamily: 'var(--font-sans)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'oklch(25% 0.03 50)',
                marginBottom: '1.125rem',
              }}
            >
              Visit
            </h4>
            <ul
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.875rem',
                listStyle: 'none',
                fontSize: '0.875rem',
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                color: 'oklch(25% 0.03 50 / 0.65)',
              }}
            >
              <li>Langford, BC</li>
              <li>Open Tue–Sat</li>
              <li>
                <a
                  href="#"
                  style={{
                    color: 'oklch(55% 0.1 50)',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                  onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                >
                  Book a Chair
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(0,0,0,0.05)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
          className="sm:flex-row"
        >
          <p
            style={{
              fontSize: '0.75rem',
              color: 'oklch(25% 0.03 50 / 0.45)',
              fontFamily: 'var(--font-sans)',
              fontWeight: 500,
            }}
          >
            © 2026 Empire Owl. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service'].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  fontSize: '0.75rem',
                  color: 'oklch(25% 0.03 50 / 0.45)',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'oklch(55% 0.1 50)'}
                onMouseLeave={e => e.currentTarget.style.color = 'oklch(25% 0.03 50 / 0.45)'}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
