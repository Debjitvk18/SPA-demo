import { Quote, Sparkles, MessageCircleHeart } from 'lucide-react';

const reviews = [
  {
    id: 1,
    quote: '"The salon feels nothing like a chain. Calm, welcoming and personal — exactly what I wanted for a big hair change."',
    author: 'Alyssa T.',
    service: 'Color transformation',
    featured: false,
  },
  {
    id: 2,
    quote: '"Kristy nailed my color transition and was so quick. My blonde looks expensive, soft and really natural."',
    author: 'Maya R.',
    service: 'Balayage client',
    featured: true,
  },
];

function StarRow({ size = 16, color = 'oklch(55% 0.1 50)' }) {
  return (
    <div style={{ display: 'flex', gap: '0.125rem' }}>
      {[...Array(5)].map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" style={{ fill: color }}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      className="section-padding"
      style={{ backgroundColor: 'oklch(95% 0.02 75)', overflow: 'hidden' }}
    >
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
            gap: '0.75rem',
            marginBottom: '2.5rem',
          }}
          className="md:flex-row md:items-end md:justify-between"
        >
          <div>
            <div
              className="glass-pill section-label"
              style={{
                backgroundColor: 'rgba(255,255,255,0.5)',
                marginBottom: '0.625rem',
              }}
            >
              <span
                style={{
                  width: '0.375rem',
                  height: '0.375rem',
                  borderRadius: '9999px',
                  backgroundColor: 'oklch(55% 0.1 50)',
                }}
              />
              Client Notes
            </div>
            <h2
              className="font-newsreader"
              style={{
                fontSize: 'clamp(1.875rem, 5vw, 3rem)',
                fontWeight: 300,
                letterSpacing: '-0.02em',
                maxWidth: '28rem',
              }}
            >
              What Langford clients say
            </h2>
          </div>
          <p
            style={{
              color: 'oklch(25% 0.03 50 / 0.6)',
              fontSize: '0.875rem',
              fontFamily: 'var(--font-sans)',
              fontWeight: 500,
              maxWidth: '20rem',
              lineHeight: 1.6,
            }}
          >
            Warm service, honest pricing and polished hair results from a local independent salon.
          </p>
        </div>

        {/* Reviews grid: 1-col → 3-col */}
        <div
          style={{
            display: 'grid',
            gap: '1rem',
            gridTemplateColumns: '1fr',
          }}
          className="md:grid-cols-3"
        >
          {/* First two reviews */}
          {reviews.map((r) => (
            <article
              key={r.id}
              style={{
                borderRadius: '1.75rem',
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                minHeight: '280px',
                position: 'relative',
                overflow: 'hidden',
                backgroundColor: r.featured ? 'oklch(55% 0.1 50)' : 'white',
                color: r.featured ? 'white' : 'oklch(25% 0.03 50)',
                boxShadow: r.featured
                  ? '0 16px 40px oklch(55% 0.1 50 / 0.22)'
                  : '0 1px 8px rgba(0,0,0,0.06)',
                border: r.featured ? 'none' : '1px solid rgba(0,0,0,0.04)',
              }}
            >
              {r.featured && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-4rem',
                    right: '-4rem',
                    width: '10rem',
                    height: '10rem',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(255,255,255,0.08)',
                  }}
                />
              )}
              <div style={{ marginBottom: '1.25rem', position: 'relative' }}>
                <StarRow
                  size={14}
                  color={r.featured ? 'rgba(255,255,255,0.9)' : 'oklch(55% 0.1 50)'}
                />
              </div>
              <p
                className="font-newsreader"
                style={{
                  fontSize: 'clamp(1.1rem, 2.5vw, 1.375rem)',
                  lineHeight: 1.4,
                  marginBottom: '1.5rem',
                  position: 'relative',
                  fontWeight: 300,
                  flex: 1,
                }}
              >
                {r.quote}
              </p>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '1.25rem',
                  borderTop: `1px solid ${r.featured ? 'rgba(255,255,255,0.2)' : 'oklch(90% 0.02 75)'}`,
                  position: 'relative',
                }}
              >
                <div>
                  <p style={{ fontSize: '0.875rem', fontWeight: 600, fontFamily: 'var(--font-sans)' }}>
                    {r.author}
                  </p>
                  <p
                    style={{
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 500,
                      color: r.featured ? 'rgba(255,255,255,0.55)' : 'oklch(25% 0.03 50 / 0.5)',
                    }}
                  >
                    {r.service}
                  </p>
                </div>
                {r.featured
                  ? <Sparkles size={28} style={{ color: 'rgba(255,255,255,0.25)' }} strokeWidth={1.5} />
                  : <Quote size={28} style={{ color: 'oklch(55% 0.1 50 / 0.2)' }} strokeWidth={1.5} />
                }
              </div>
            </article>
          ))}

          {/* Third column: compact review + rating */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            {/* Compact review */}
            <article
              style={{
                backgroundColor: 'white',
                borderRadius: '1.75rem',
                padding: '1.5rem',
                boxShadow: '0 1px 8px rgba(0,0,0,0.06)',
                border: '1px solid rgba(0,0,0,0.04)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.875rem',
                  marginBottom: '1rem',
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=160"
                  style={{
                    width: '3.25rem',
                    height: '3.25rem',
                    borderRadius: '0.875rem',
                    objectFit: 'cover',
                  }}
                  alt="Salon client"
                />
                <div>
                  <StarRow size={11} />
                  <p
                    style={{
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      fontFamily: 'var(--font-sans)',
                      marginTop: '0.25rem',
                    }}
                  >
                    Jenna L.
                  </p>
                </div>
              </div>
              <p
                style={{
                  fontSize: '0.875rem',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  lineHeight: 1.6,
                  color: 'oklch(25% 0.03 50 / 0.7)',
                }}
              >
                My curls finally have shape without losing softness. The appointment felt relaxed and thoughtful.
              </p>
            </article>

            {/* Rating widget */}
            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.55)',
                borderRadius: '1.75rem',
                padding: '1.5rem',
                border: '1px solid rgba(255,255,255,0.7)',
                boxShadow: '0 1px 6px rgba(0,0,0,0.04)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.875rem',
                }}
              >
                <div>
                  <p
                    style={{
                      fontSize: '0.6rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                      color: 'oklch(55% 0.1 50)',
                      fontWeight: 600,
                      fontFamily: 'var(--font-sans)',
                      marginBottom: '0.25rem',
                    }}
                  >
                    Salon rating
                  </p>
                  <p
                    className="font-newsreader"
                    style={{ fontSize: '3rem', fontWeight: 300, lineHeight: 1 }}
                  >
                    4.9
                  </p>
                </div>
                <div
                  style={{
                    width: '3.25rem',
                    height: '3.25rem',
                    borderRadius: '9999px',
                    backgroundColor: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'oklch(55% 0.1 50)',
                    boxShadow: '0 1px 6px rgba(0,0,0,0.1)',
                  }}
                >
                  <MessageCircleHeart size={22} strokeWidth={1.5} />
                </div>
              </div>
              <p
                style={{
                  fontSize: '0.8rem',
                  color: 'oklch(25% 0.03 50 / 0.6)',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  lineHeight: 1.55,
                }}
              >
                Loved for blonding, layered cuts, lashes, brows and friendly local care.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
