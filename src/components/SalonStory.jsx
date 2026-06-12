import { Crown, Flower2, HeartHandshake, Award, UserCheck, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: <HeartHandshake size={18} strokeWidth={1.5} />,
    title: 'Local care',
    description: 'Two-sisters energy with warm, independent service.',
  },
  {
    icon: <Award size={18} strokeWidth={1.5} />,
    title: 'Color focus',
    description: 'Fast, precise blonding and thoughtful transitions.',
  },
  {
    icon: <UserCheck size={18} strokeWidth={1.5} />,
    title: 'Personal plan',
    description: 'Mapped to your texture, density and maintenance.',
  },
];

const hours = [
  { label: 'Open Tue', time: '11–7', featured: false },
  { label: 'Wed–Fri', time: '9–7', featured: false },
  { label: 'Saturday', time: '9–4', featured: false },
  { label: 'Sun / Mon', time: 'Closed', featured: true },
];

const stats = [
  { value: '5.0', label: 'Rated' },
  { value: '1:1', label: 'Care' },
  { value: 'Local', label: 'Owned' },
];

export default function SalonStory() {
  return (
    <section id="about" className="section-padding">
      <div
        style={{
          maxWidth: '80rem',
          margin: '0 auto',
          paddingLeft: '1rem',
          paddingRight: '1rem',
        }}
      >
        {/* Two-column layout: stacked on mobile, side-by-side on lg */}
        <div
          style={{
            display: 'grid',
            gap: '1.5rem',
            gridTemplateColumns: '1fr',
            alignItems: 'stretch',
          }}
          className="lg:grid-cols-[5fr_7fr]"
        >

          {/* Left: Stylist image card */}
          <div
            style={{
              position: 'relative',
              borderRadius: '2rem',
              overflow: 'hidden',
              minHeight: 'clamp(360px, 60vw, 560px)',
              backgroundColor: 'oklch(95% 0.02 75)',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=1000"
              alt="Kristy at Empire Owl salon"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)',
              }}
            />

            {/* Top badge */}
            <div
              style={{
                position: 'absolute',
                top: '1.25rem',
                left: '1.25rem',
                backgroundColor: 'rgba(255,255,255,0.92)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                borderRadius: '9999px',
                padding: '0.375rem 1rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'oklch(55% 0.1 50)',
                fontFamily: 'var(--font-sans)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <Crown size={14} strokeWidth={1.5} />
              Independent Langford salon
            </div>

            {/* Bottom glass card */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '1.25rem',
              }}
            >
              <div
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '1.5rem',
                  padding: '1.25rem',
                  color: 'white',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    marginBottom: '1rem',
                  }}
                >
                  <div>
                    <h3
                      className="font-newsreader"
                      style={{
                        fontSize: 'clamp(1.2rem, 3vw, 1.625rem)',
                        fontWeight: 300,
                        marginBottom: '0.25rem',
                      }}
                    >
                      Kristy &amp; the Empire Owl team
                    </h3>
                    <p
                      style={{
                        color: 'rgba(255,255,255,0.75)',
                        fontSize: '0.8rem',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 500,
                      }}
                    >
                      Blonding, color transitions &amp; precision styling
                    </p>
                  </div>
                  <div
                    style={{
                      width: '2.5rem',
                      height: '2.5rem',
                      borderRadius: '9999px',
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Flower2 size={18} strokeWidth={1.5} />
                  </div>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '0.5rem',
                    textAlign: 'center',
                  }}
                >
                  {stats.map((s) => (
                    <div
                      key={s.label}
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.15)',
                        borderRadius: '0.875rem',
                        padding: '0.625rem 0.375rem',
                      }}
                    >
                      <p className="font-newsreader" style={{ fontSize: '1.375rem', fontWeight: 300 }}>
                        {s.value}
                      </p>
                      <p
                        style={{
                          fontSize: '0.6rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.1em',
                          color: 'rgba(255,255,255,0.55)',
                          fontWeight: 600,
                          fontFamily: 'var(--font-sans)',
                        }}
                      >
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            {/* Story card */}
            <div
              style={{
                backgroundColor: 'oklch(95% 0.02 75)',
                borderRadius: '2rem',
                padding: 'clamp(1.5rem, 4vw, 3rem)',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 1px 8px rgba(0,0,0,0.05)',
                flex: 1,
              }}
            >
              {/* Glow blobs */}
              <div
                style={{
                  position: 'absolute',
                  top: '-5rem',
                  right: '-5rem',
                  width: '16rem',
                  height: '16rem',
                  borderRadius: '9999px',
                  backgroundColor: 'oklch(55% 0.1 50)',
                  opacity: 0.15,
                  filter: 'blur(80px)',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '-5rem',
                  left: '-5rem',
                  width: '16rem',
                  height: '16rem',
                  borderRadius: '9999px',
                  backgroundColor: 'oklch(55% 0.1 50)',
                  opacity: 0.08,
                  filter: 'blur(80px)',
                  pointerEvents: 'none',
                }}
              />

              <div style={{ position: 'relative', zIndex: 1 }}>
                <div
                  className="glass-pill section-label"
                  style={{
                    marginBottom: '1.25rem',
                    backgroundColor: 'rgba(255,255,255,0.5)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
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
                  Royal Results, Wise Care
                </div>

                <h2
                  className="font-newsreader"
                  style={{
                    fontSize: 'clamp(1.75rem, 4.5vw, 2.75rem)',
                    fontWeight: 300,
                    letterSpacing: '-0.02em',
                    marginBottom: '1rem',
                    lineHeight: 1.2,
                  }}
                >
                  A small independent salon with a big reputation
                </h2>

                <p
                  style={{
                    color: 'oklch(25% 0.03 50 / 0.7)',
                    fontSize: 'clamp(0.875rem, 2vw, 1.0625rem)',
                    marginBottom: '1.5rem',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 500,
                    lineHeight: 1.7,
                  }}
                >
                  Clients describe Empire Owl as a community-focused alternative to corporate chains:
                  elevated results, honest guidance and dedicated attention in a cozy homestyle environment.
                </p>

                {/* Feature cards */}
                <div
                  style={{
                    display: 'grid',
                    gap: '0.75rem',
                    gridTemplateColumns: '1fr',
                    marginBottom: '1.5rem',
                  }}
                  className="sm:grid-cols-3"
                >
                  {features.map((f) => (
                    <div
                      key={f.title}
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.6)',
                        border: '1px solid rgba(255,255,255,0.7)',
                        borderRadius: '1.25rem',
                        padding: '1rem',
                        boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
                      }}
                    >
                      <div
                        style={{
                          width: '2.25rem',
                          height: '2.25rem',
                          borderRadius: '9999px',
                          backgroundColor: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'oklch(55% 0.1 50)',
                          boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
                          marginBottom: '0.75rem',
                        }}
                      >
                        {f.icon}
                      </div>
                      <h3
                        className="font-newsreader"
                        style={{ fontSize: '1.125rem', fontWeight: 300, marginBottom: '0.25rem' }}
                      >
                        {f.title}
                      </h3>
                      <p
                        style={{
                          fontSize: '0.75rem',
                          color: 'oklch(25% 0.03 50 / 0.6)',
                          fontFamily: 'var(--font-sans)',
                          fontWeight: 500,
                          lineHeight: 1.55,
                        }}
                      >
                        {f.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    alignItems: 'flex-start',
                  }}
                  className="sm:flex-row sm:items-center"
                >
                  <a
                    href="#"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      backgroundColor: 'oklch(55% 0.1 50)',
                      color: 'white',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '9999px',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      fontFamily: 'var(--font-sans)',
                      textDecoration: 'none',
                      boxShadow: '0 4px 16px oklch(55% 0.1 50 / 0.3)',
                      transition: 'background-color 0.2s',
                    }}
                  >
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'rgba(255,255,255,0.2)',
                        borderRadius: '9999px',
                        width: '1.375rem',
                        height: '1.375rem',
                      }}
                    >
                      <ArrowRight size={12} strokeWidth={1.5} />
                    </span>
                    Meet the Salon
                  </a>
                  <span
                    style={{
                      fontSize: '0.875rem',
                      color: 'oklch(25% 0.03 50 / 0.55)',
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 500,
                    }}
                  >
                    Open Tuesday to Saturday in Langford.
                  </span>
                </div>
              </div>
            </div>

            {/* Hours grid */}
            <div
              id="visit"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '0.75rem',
              }}
              className="sm:grid-cols-4"
            >
              {hours.map((h) => (
                <div
                  key={h.label}
                  style={{
                    borderRadius: '1.25rem',
                    padding: '1rem',
                    boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
                    backgroundColor: h.featured ? 'oklch(55% 0.1 50)' : 'white',
                    border: h.featured ? 'none' : '1px solid oklch(90% 0.02 75)',
                    color: h.featured ? 'white' : 'oklch(25% 0.03 50)',
                  }}
                >
                  <p
                    style={{
                      fontSize: '0.6rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      fontWeight: 600,
                      fontFamily: 'var(--font-sans)',
                      marginBottom: '0.25rem',
                      color: h.featured ? 'rgba(255,255,255,0.6)' : 'oklch(55% 0.1 50)',
                    }}
                  >
                    {h.label}
                  </p>
                  <p className="font-newsreader" style={{ fontSize: '1.375rem', fontWeight: 300 }}>
                    {h.time}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
