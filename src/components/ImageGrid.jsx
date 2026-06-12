import { Sparkles, Eye } from 'lucide-react';

export default function ImageGrid() {
  return (
    <section className="section-padding" style={{ overflow: 'hidden' }}>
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
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          {/* Top row: badge + desc on md+ */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            <div
              className="glass-pill section-label"
              style={{ alignSelf: 'flex-start', marginBottom: 0 }}
            >
              <span
                style={{
                  width: '0.375rem',
                  height: '0.375rem',
                  borderRadius: '9999px',
                  backgroundColor: 'oklch(55% 0.1 50)',
                }}
              />
              Inside the Chair
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
              }}
              className="md:flex-row md:items-end md:justify-between"
            >
              <h2
                className="font-newsreader"
                style={{
                  fontSize: 'clamp(1.75rem, 4.5vw, 2.75rem)',
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em',
                  fontWeight: 300,
                  maxWidth: '36rem',
                }}
              >
                Cuts, color and beauty details with a lived-in finish
              </h2>
              <p
                style={{
                  color: 'oklch(25% 0.03 50 / 0.6)',
                  fontSize: '0.875rem',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  maxWidth: '20rem',
                  lineHeight: 1.6,
                  flexShrink: 0,
                }}
              >
                A quick look at the textures, tones and cozy salon moments clients come back for.
              </p>
            </div>
          </div>
        </div>

        {/* ── Mobile layout: single column stack ── */}
        {/* ── Tablet/Desktop: grid ── */}
        <div
          style={{
            display: 'grid',
            gap: '1rem',
            gridTemplateColumns: '1fr',
          }}
          className="sm:grid-cols-2 lg:grid-cols-12"
        >
          {/* Left column */}
          <div
            style={{ display: 'grid', gap: '1rem' }}
            className="sm:col-span-1 lg:col-span-3 sm:grid-cols-2 lg:grid-cols-1"
          >
            {/* Image 1 */}
            <div
              style={{
                position: 'relative',
                borderRadius: '1.5rem',
                overflow: 'hidden',
                minHeight: '220px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=700"
                alt="Precision haircut styling"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.6s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.45), transparent)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '1rem',
                  left: '1rem',
                  right: '1rem',
                  color: 'white',
                }}
              >
                <p
                  style={{
                    fontSize: '0.625rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: 'rgba(255,255,255,0.7)',
                    fontWeight: 600,
                    fontFamily: 'var(--font-sans)',
                    marginBottom: '0.2rem',
                  }}
                >
                  Precision
                </p>
                <p className="font-newsreader" style={{ fontSize: '1.2rem', fontWeight: 300 }}>
                  Layered cuts
                </p>
              </div>
            </div>

            {/* Image 2 */}
            <div
              style={{
                position: 'relative',
                borderRadius: '1.5rem',
                overflow: 'hidden',
                minHeight: '200px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=700"
                alt="Curly hair styling result"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.6s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '0.875rem',
                  left: '0.875rem',
                  background: 'rgba(255,255,255,0.85)',
                  backdropFilter: 'blur(6px)',
                  WebkitBackdropFilter: 'blur(6px)',
                  borderRadius: '9999px',
                  padding: '0.3rem 0.75rem',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'oklch(55% 0.1 50)',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                Curl care
              </div>
            </div>
          </div>

          {/* Center feature image */}
          <div
            style={{
              position: 'relative',
              borderRadius: '1.75rem',
              overflow: 'hidden',
              minHeight: 'clamp(320px, 50vw, 520px)',
              boxShadow: '0 20px 60px oklch(55% 0.1 50 / 0.12)',
            }}
            className="sm:col-span-2 lg:col-span-6"
          >
            <img
              src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=1100"
              alt="Salon color appointment"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.6s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.05)),' +
                  'radial-gradient(circle at 25% 20%, rgba(255,255,255,0.2), transparent 28%)',
              }}
            />
            {/* Top badge */}
            <div
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.25)',
                borderRadius: '9999px',
                padding: '0.4rem 1rem',
                color: 'white',
                fontSize: '0.75rem',
                fontWeight: 600,
                fontFamily: 'var(--font-sans)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <Sparkles size={14} strokeWidth={1.5} />
              Color in progress
            </div>

            {/* Bottom info */}
            <div
              style={{
                position: 'absolute',
                bottom: '1.25rem',
                left: '1.25rem',
                right: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                color: 'white',
              }}
              className="md:flex-row md:items-end md:justify-between"
            >
              <div>
                <p
                  style={{
                    fontSize: '0.625rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: 'rgba(255,255,255,0.55)',
                    fontWeight: 600,
                    fontFamily: 'var(--font-sans)',
                    marginBottom: '0.375rem',
                  }}
                >
                  Signature Service
                </p>
                <h3
                  className="font-newsreader"
                  style={{
                    fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)',
                    lineHeight: 1.1,
                    marginBottom: '0.5rem',
                    fontWeight: 300,
                  }}
                >
                  Soft blonding, shiny brunettes, confident cuts
                </h3>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.75)',
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 500,
                    maxWidth: '26rem',
                    lineHeight: 1.55,
                  }}
                >
                  Consultation-led appointments for color goals, hair health, timing and maintenance.
                </p>
              </div>
              <div
                style={{
                  backgroundColor: 'white',
                  color: 'oklch(25% 0.03 50)',
                  borderRadius: '1.25rem',
                  padding: '1rem',
                  minWidth: '8rem',
                  flexShrink: 0,
                  boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
                  alignSelf: 'flex-start',
                }}
                className="md:self-auto"
              >
                <p
                  style={{
                    fontSize: '0.6rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'oklch(55% 0.1 50)',
                    fontWeight: 600,
                    fontFamily: 'var(--font-sans)',
                    marginBottom: '0.2rem',
                  }}
                >
                  From
                </p>
                <p className="font-newsreader" style={{ fontSize: '1.75rem', lineHeight: 1, fontWeight: 300 }}>
                  $35
                </p>
                <p
                  style={{
                    fontSize: '0.7rem',
                    color: 'oklch(25% 0.03 50 / 0.55)',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 500,
                    marginTop: '0.2rem',
                  }}
                >
                  cuts &amp; styling
                </p>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div
            style={{ display: 'grid', gap: '1rem' }}
            className="sm:col-span-1 lg:col-span-3"
          >
            {/* Blowout image */}
            <div
              style={{
                position: 'relative',
                borderRadius: '1.5rem',
                overflow: 'hidden',
                minHeight: '220px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800"
                alt="Fresh salon blowout"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.6s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.45), transparent)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '1rem',
                  left: '1rem',
                  color: 'white',
                }}
              >
                <p className="font-newsreader" style={{ fontSize: '1.4rem', fontWeight: 300 }}>
                  Blowouts
                </p>
                <p
                  style={{
                    fontSize: '0.7rem',
                    color: 'rgba(255,255,255,0.7)',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 500,
                  }}
                >
                  polished finishing
                </p>
              </div>
            </div>

            {/* Brows & lashes card */}
            <div
              style={{
                backgroundColor: 'oklch(95% 0.02 75)',
                borderRadius: '1.5rem',
                padding: '1.25rem',
                minHeight: '160px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
                border: '1px solid oklch(90% 0.02 75 / 0.5)',
              }}
            >
              <div
                style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  borderRadius: '9999px',
                  backgroundColor: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'oklch(55% 0.1 50)',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
                }}
              >
                <Eye size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h3
                  className="font-newsreader"
                  style={{ fontSize: '1.25rem', lineHeight: 1.2, marginBottom: '0.375rem', fontWeight: 300 }}
                >
                  Brows, lashes &amp; details
                </h3>
                <p
                  style={{
                    fontSize: '0.8rem',
                    color: 'oklch(25% 0.03 50 / 0.6)',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 500,
                    lineHeight: 1.5,
                  }}
                >
                  Beauty add-ons that finish the look without feeling overdone.
                </p>
              </div>
            </div>

            {/* Beauty image */}
            <div
              style={{
                position: 'relative',
                borderRadius: '1.5rem',
                overflow: 'hidden',
                minHeight: '180px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80&w=700"
                alt="Brow and lash beauty service"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.6s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '0.875rem',
                  right: '0.875rem',
                  backgroundColor: 'oklch(55% 0.1 50)',
                  color: 'white',
                  borderRadius: '9999px',
                  padding: '0.3rem 0.75rem',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  fontFamily: 'var(--font-sans)',
                }}
              >
                Beauty
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
