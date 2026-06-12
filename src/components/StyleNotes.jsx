const posts = [
  {
    id: 1,
    category: 'Balayage Care',
    title: 'How to make your salon color last longer',
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=1000',
    alt: 'Hair styling inspiration',
    featured: true,
  },
  {
    id: 2,
    category: 'Cuts',
    title: 'Layered cuts: what to ask for before you sit down',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=400',
    alt: 'Curly hair guide',
    featured: false,
  },
  {
    id: 3,
    category: 'Color',
    title: 'When a color correction needs an hourly consult',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=400',
    alt: 'Hair color consultation',
    featured: false,
  },
  {
    id: 4,
    category: 'Beauty',
    title: 'Brows, lashes, and micro tattoos: choosing the right detail',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80&w=400',
    alt: 'Brows and lashes',
    featured: false,
  },
];

export default function StyleNotes() {
  const featured = posts.find((p) => p.featured);
  const sidebar = posts.filter((p) => !p.featured);

  return (
    <section className="section-padding">
      <div
        style={{
          maxWidth: '80rem',
          margin: '0 auto',
          paddingLeft: '1rem',
          paddingRight: '1rem',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginBottom: '3rem',
            textAlign: 'center',
          }}
        >
          <div
            className="glass-pill section-label"
            style={{
              backgroundColor: 'oklch(95% 0.02 75)',
              marginBottom: '0.75rem',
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
            Style Notes
          </div>
          <h2
            className="font-newsreader"
            style={{
              fontSize: 'clamp(1.875rem, 5vw, 3rem)',
              fontWeight: 300,
              letterSpacing: '-0.02em',
            }}
          >
            Hair guides and<br />beauty inspiration
          </h2>
        </div>

        {/* Layout: stacked on mobile, 2-col on md+ */}
        <div
          style={{
            display: 'grid',
            gap: '2rem',
            gridTemplateColumns: '1fr',
          }}
          className="md:grid-cols-[7fr_5fr]"
        >
          {/* Featured post */}
          <a
            href="#"
            style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column' }}
          >
            <div
              style={{
                borderRadius: '1.5rem',
                overflow: 'hidden',
                marginBottom: '1.25rem',
                aspectRatio: '4/3',
                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                position: 'relative',
              }}
            >
              <img
                src={featured.image}
                alt={featured.alt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.6s ease',
                  display: 'block',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
            </div>
            <p
              style={{
                fontSize: '0.75rem',
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                color: 'oklch(25% 0.03 50 / 0.55)',
                marginBottom: '0.5rem',
              }}
            >
              {featured.category}
            </p>
            <h3
              className="font-newsreader"
              style={{
                fontSize: 'clamp(1.375rem, 3vw, 1.875rem)',
                fontWeight: 300,
                lineHeight: 1.25,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'oklch(55% 0.1 50)'}
              onMouseLeave={e => e.currentTarget.style.color = 'inherit'}
            >
              {featured.title}
            </h3>
          </a>

          {/* Sidebar posts */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              paddingLeft: 0,
            }}
            className="md:pl-4 lg:pl-8"
          >
            {sidebar.map((post, idx) => (
              <div key={post.id}>
                <a
                  href="#"
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'flex-start',
                    textDecoration: 'none',
                    color: 'inherit',
                  }}
                >
                  <div
                    style={{
                      width: '6rem',
                      height: '6rem',
                      borderRadius: '0.875rem',
                      overflow: 'hidden',
                      flexShrink: 0,
                      boxShadow: '0 1px 6px rgba(0,0,0,0.08)',
                      position: 'relative',
                    }}
                  >
                    <img
                      src={post.image}
                      alt={post.alt}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease',
                        display: 'block',
                      }}
                      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                    />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p
                      style={{
                        fontSize: '0.65rem',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 500,
                        color: 'oklch(25% 0.03 50 / 0.55)',
                        marginBottom: '0.35rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                      }}
                    >
                      {post.category}
                    </p>
                    <h3
                      className="font-newsreader"
                      style={{
                        fontSize: 'clamp(1rem, 2vw, 1.125rem)',
                        fontWeight: 300,
                        lineHeight: 1.35,
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.color = 'oklch(55% 0.1 50)'}
                      onMouseLeave={e => e.currentTarget.style.color = 'inherit'}
                    >
                      {post.title}
                    </h3>
                  </div>
                </a>
                {idx < sidebar.length - 1 && (
                  <div
                    style={{
                      width: '100%',
                      height: '1px',
                      backgroundColor: 'oklch(90% 0.02 75)',
                      marginTop: '1.5rem',
                      opacity: 0.6,
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
