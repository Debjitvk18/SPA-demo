import { Home, ArrowRight, Clock, CheckCircle, ChevronsLeftRight } from 'lucide-react';

const avatars = [
  {
    src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100',
    alt: 'Client with styled hair',
  },
  {
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
    alt: 'Client haircut',
    large: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=100',
    alt: 'Client color result',
  },
];

export default function WhyUs() {
  return (
    <section className="section-padding" style={{ textAlign: 'center' }}>
      <div
        style={{
          maxWidth: '80rem',
          margin: '0 auto',
          paddingLeft: '1rem',
          paddingRight: '1rem',
        }}
      >
        {/* Section header */}
        <div
          className="glass-pill section-label"
          style={{ display: 'inline-flex', marginBottom: '1rem' }}
        >
          <span
            style={{
              width: '0.375rem',
              height: '0.375rem',
              borderRadius: '9999px',
              backgroundColor: 'oklch(55% 0.1 50)',
            }}
          />
          Why Locals Choose Us
        </div>

        <h2
          className="font-newsreader"
          style={{
            fontSize: 'clamp(1.875rem, 5vw, 3rem)',
            fontWeight: 300,
            letterSpacing: '-0.02em',
            marginBottom: '3rem',
            maxWidth: '36rem',
            margin: '0 auto 3rem',
          }}
        >
          Beauty that feels personal, polished, and never rushed
        </h2>

        {/* Main grid: mobile single column, tablet 2-col, desktop 3-col */}
        <div
          style={{
            display: 'grid',
            gap: '1rem',
            gridTemplateColumns: '1fr',
            textAlign: 'left',
          }}
          className="md:grid-cols-2 lg:grid-cols-3"
        >

          {/* Before / After Panel */}
          <div
            style={{
              position: 'relative',
              borderRadius: '2rem',
              overflow: 'hidden',
              backgroundColor: 'oklch(95% 0.02 75)',
              padding: '0.5rem',
              boxShadow: '0 1px 8px rgba(0,0,0,0.06)',
              minHeight: 'clamp(320px, 55vw, 520px)',
            }}
            className="md:col-span-2 lg:col-span-1 lg:row-span-2"
          >
            {/* Image pair */}
            <div
              style={{
                position: 'absolute',
                inset: '0.5rem',
                borderRadius: '1.5rem',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                }}
              >
                <img
                  src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg"
                  alt="Hair before transformation"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left', filter: 'brightness(0.9)' }}
                />
                <img
                  src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800"
                  alt="Hair after transformation"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'right', filter: 'contrast(1.15) saturate(1.1)' }}
                />
              </div>
              {/* Gradient */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%, rgba(0,0,0,0.08) 100%)',
                }}
              />
              {/* Before / After labels */}
              <div
                style={{
                  position: 'absolute',
                  top: '0.875rem',
                  left: '0.875rem',
                  backgroundColor: 'rgba(255,255,255,0.88)',
                  backdropFilter: 'blur(6px)',
                  WebkitBackdropFilter: 'blur(6px)',
                  borderRadius: '9999px',
                  padding: '0.25rem 0.75rem',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  fontFamily: 'var(--font-sans)',
                }}
              >
                Before
              </div>
              <div
                style={{
                  position: 'absolute',
                  top: '0.875rem',
                  right: '0.875rem',
                  backgroundColor: 'rgba(255,255,255,0.88)',
                  backdropFilter: 'blur(6px)',
                  WebkitBackdropFilter: 'blur(6px)',
                  borderRadius: '9999px',
                  padding: '0.25rem 0.75rem',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  fontFamily: 'var(--font-sans)',
                }}
              >
                After
              </div>
              {/* Center divider */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '2px',
                  backgroundColor: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 8px rgba(0,0,0,0.25)',
                }}
              >
                <div
                  style={{
                    width: '2.25rem',
                    height: '2.25rem',
                    borderRadius: '9999px',
                    backgroundColor: 'white',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'oklch(55% 0.1 50)',
                  }}
                >
                  <ChevronsLeftRight size={14} strokeWidth={1.5} />
                </div>
              </div>
            </div>

            {/* Bottom overlay card */}
            <div
              style={{
                position: 'absolute',
                bottom: '1rem',
                left: '1rem',
                right: '1rem',
                backgroundColor: 'rgba(0,0,0,0.45)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: '1.25rem',
                padding: '1.125rem',
                color: 'white',
              }}
            >
              <p
                style={{
                  fontSize: '0.6rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  color: 'rgba(255,255,255,0.55)',
                  fontWeight: 600,
                  fontFamily: 'var(--font-sans)',
                  marginBottom: '0.375rem',
                }}
              >
                Transformation focused
              </p>
              <h3
                className="font-newsreader"
                style={{
                  fontSize: 'clamp(1.2rem, 3vw, 1.625rem)',
                  fontWeight: 300,
                  marginBottom: '0.75rem',
                }}
              >
                Real color, cut &amp; curl glow-ups
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {[
                  { icon: <Clock size={13} strokeWidth={1.5} />, label: 'Same-visit polish' },
                  { icon: <CheckCircle size={13} strokeWidth={1.5} />, label: 'Blonding + style' },
                ].map(({ icon, label }) => (
                  <span
                    key={label}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.375rem',
                      fontSize: '0.75rem',
                      backgroundColor: 'rgba(255,255,255,0.18)',
                      borderRadius: '9999px',
                      padding: '0.3rem 0.75rem',
                      fontFamily: 'var(--font-sans)',
                    }}
                  >
                    {icon}
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Cozy experience card */}
          <div
            style={{
              backgroundColor: 'oklch(95% 0.02 75)',
              borderRadius: '2rem',
              padding: '1.75rem',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
              minHeight: '220px',
            }}
          >
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div
                style={{
                  width: '2.75rem',
                  height: '2.75rem',
                  borderRadius: '9999px',
                  backgroundColor: 'white',
                  color: 'oklch(55% 0.1 50)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
                  marginBottom: '1rem',
                }}
              >
                <Home size={18} strokeWidth={1.5} />
              </div>
              <h3
                className="font-newsreader"
                style={{ fontSize: 'clamp(1.5rem, 3vw, 1.875rem)', fontWeight: 300, marginBottom: '0.5rem' }}
              >
                Cozy homestyle experience
              </h3>
              <p
                style={{
                  color: 'oklch(25% 0.03 50 / 0.6)',
                  fontSize: '0.875rem',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  lineHeight: 1.6,
                }}
              >
                A calm, welcoming chair for big changes, quick trims and beauty add-ons.
              </p>
            </div>
            {/* Decorative image */}
            <img
              src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=600"
              alt="Salon hair tools"
              style={{
                position: 'absolute',
                bottom: '-2rem',
                right: '-2.5rem',
                width: '11rem',
                height: '11rem',
                objectFit: 'cover',
                borderRadius: '9999px',
                opacity: 0.3,
                mixBlendMode: 'multiply',
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* Free consultation card */}
          <div
            style={{
              backgroundColor: 'white',
              border: '1px solid oklch(90% 0.02 75)',
              borderRadius: '2rem',
              padding: '1.5rem',
              boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  display: 'inline-flex',
                  fontSize: '0.6rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'oklch(55% 0.1 50)',
                  backgroundColor: 'oklch(95% 0.02 75)',
                  padding: '0.2rem 0.625rem',
                  borderRadius: '9999px',
                  fontWeight: 600,
                  fontFamily: 'var(--font-sans)',
                  marginBottom: '0.75rem',
                }}
              >
                Free
              </div>
              <h3
                className="font-newsreader"
                style={{ fontSize: '1.375rem', fontWeight: 300, marginBottom: '0.375rem' }}
              >
                Consultation-first color
              </h3>
              <p
                style={{
                  color: 'oklch(25% 0.03 50 / 0.6)',
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  lineHeight: 1.55,
                }}
              >
                Complimentary consults for complex work, corrections and extensions.
              </p>
            </div>
            <a
              href="#"
              style={{
                backgroundColor: 'oklch(55% 0.1 50)',
                color: 'white',
                width: '2.75rem',
                height: '2.75rem',
                borderRadius: '9999px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 4px 12px oklch(55% 0.1 50 / 0.3)',
                textDecoration: 'none',
                transition: 'background-color 0.2s',
              }}
            >
              <ArrowRight size={18} strokeWidth={1.5} />
            </a>
          </div>

          {/* Pricing highlight card */}
          <div
            style={{
              backgroundColor: 'oklch(55% 0.1 50)',
              color: 'white',
              borderRadius: '2rem',
              padding: '1.75rem',
              boxShadow: '0 16px 40px oklch(55% 0.1 50 / 0.25)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-2.5rem',
                right: '-2.5rem',
                width: '8rem',
                height: '8rem',
                borderRadius: '9999px',
                backgroundColor: 'rgba(255,255,255,0.1)',
              }}
            />
            <p
              style={{
                fontSize: '0.6rem',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: 'rgba(255,255,255,0.55)',
                fontWeight: 600,
                fontFamily: 'var(--font-sans)',
                marginBottom: '0.5rem',
              }}
            >
              Correction work
            </p>
            <h3
              className="font-newsreader"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 300, marginBottom: '0.5rem' }}
            >
              $110/hr
            </h3>
            <p
              style={{
                color: 'rgba(255,255,255,0.75)',
                fontSize: '0.875rem',
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                marginBottom: '1.25rem',
                lineHeight: 1.55,
              }}
            >
              Careful resets when your hair needs a plan.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {['Extensions $200–$250', 'Tinsel $5/strand'].map((tag) => (
                <span
                  key={tag}
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.15)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    fontFamily: 'var(--font-sans)',
                    borderRadius: '9999px',
                    padding: '0.35rem 0.75rem',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Avatars + rating card */}
          <div
            style={{
              backgroundColor: 'oklch(95% 0.02 75)',
              borderRadius: '2rem',
              padding: '1.75rem',
              boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              textAlign: 'center',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                marginBottom: '1.25rem',
              }}
            >
              {avatars.map((a, i) => (
                <img
                  key={i}
                  src={a.src}
                  alt={a.alt}
                  style={{
                    width: a.large ? '5rem' : '4rem',
                    height: a.large ? '5rem' : '4rem',
                    borderRadius: '9999px',
                    objectFit: 'cover',
                    border: '3px solid oklch(95% 0.02 75)',
                    marginLeft: i === 0 ? 0 : '-1rem',
                    zIndex: a.large ? 2 : 1,
                    transform: a.large ? 'translateY(-0.375rem)' : 'none',
                    boxShadow: a.large ? '0 4px 16px rgba(0,0,0,0.15)' : 'none',
                    position: 'relative',
                  }}
                />
              ))}
            </div>
            <h3
              className="font-newsreader"
              style={{ fontSize: '1.375rem', fontWeight: 300, marginBottom: '0.375rem' }}
            >
              Tailored to your texture
            </h3>
            <p
              style={{
                color: 'oklch(25% 0.03 50 / 0.6)',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                lineHeight: 1.55,
              }}
            >
              Layered cuts, curls, density-aware color and extensions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
