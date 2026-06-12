import { ArrowRight, Scissors } from 'lucide-react';

export default function Hero() {
  return (
    <section
      style={{
        paddingTop: '5.5rem',    /* 88px — clears 72px navbar + buffer */
        paddingBottom: '2rem',
        paddingLeft: '1rem',
        paddingRight: '1rem',
      }}
    >
      <div
        style={{
          maxWidth: '80rem',
          margin: '0 auto',
        }}
      >
        {/* Hero card */}
        <div
          style={{
            position: 'relative',
            borderRadius: '2rem',
            overflow: 'hidden',
            backgroundColor: '#1b120d',
            minHeight: 'clamp(520px, 75vw, 760px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem 1.25rem',
            textAlign: 'center',
            color: 'white',
            boxShadow: '0 25px 60px oklch(55% 0.1 50 / 0.12)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {/* Background image */}
          <img
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c62b5438-f75e-4904-bfd1-674ae5303d47_3840w.webp"
            alt="Empire Owl hair salon styling session"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.55,
              mixBlendMode: 'screen',
            }}
          />

          {/* Gradient overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.25), transparent 30%),' +
                'radial-gradient(circle at 80% 70%, rgba(152,106,62,0.4), transparent 28%),' +
                'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.6))',
              pointerEvents: 'none',
            }}
          />

          {/* Arch overlay */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: '-10%',
              width: '120%',
              height: '50%',
              borderTop: '1px dashed rgba(255,255,255,0.18)',
              borderRadius: '100% 100% 0 0',
              pointerEvents: 'none',
              opacity: 0.45,
            }}
          />

          {/* Hero content */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              maxWidth: '44rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '0 0.5rem',
            }}
          >
            <h1
              className="font-newsreader"
              style={{
                fontSize: 'clamp(2.25rem, 7vw, 5.5rem)',
                lineHeight: 1.05,
                marginBottom: '1.25rem',
                letterSpacing: '-0.025em',
                fontWeight: 300,
              }}
            >
              Royal hair, wise hands, homestyle care
            </h1>

            <p
              className="font-newsreader"
              style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                color: 'rgba(255,255,255,0.8)',
                maxWidth: '36rem',
                fontWeight: 300,
                lineHeight: 1.6,
              }}
            >
              Empire Owl is a highly rated independent salon in Langford, BC,
              blending elevated cuts, lived-in color, extensions, brows, lashes,
              and micro tattoos with warm, one-on-one attention.
            </p>

            <button
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.625rem',
                marginTop: '2rem',
                padding: '0.75rem 1.5rem',
                background: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(255,255,255,0.22)',
                borderRadius: '9999px',
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: 500,
                fontFamily: 'var(--font-sans)',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                transition: 'background 0.2s',
              }}
            >
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'white',
                  color: 'black',
                  borderRadius: '9999px',
                  width: '1.5rem',
                  height: '1.5rem',
                }}
              >
                <ArrowRight size={14} strokeWidth={1.5} />
              </span>
              Explore the service menu
            </button>
          </div>

          {/* Price card — bottom-left, hidden on smallest screens */}
          <div
            className="hidden sm:flex"
            style={{
              position: 'absolute',
              left: '1.25rem',
              bottom: '1.25rem',
              zIndex: 20,
              alignItems: 'center',
              gap: '0.875rem',
              background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '1.5rem',
              padding: '1rem',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            }}
          >
            <div
              style={{
                width: '2.75rem',
                height: '2.75rem',
                borderRadius: '0.875rem',
                backgroundColor: 'white',
                color: 'oklch(55% 0.1 50)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Scissors size={20} strokeWidth={1.5} />
            </div>
            <div>
              <p
                style={{
                  fontSize: '0.6rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'rgba(255,255,255,0.55)',
                  fontWeight: 600,
                  fontFamily: 'var(--font-sans)',
                  marginBottom: '0.15rem',
                }}
              >
                Cuts from
              </p>
              <p className="font-newsreader" style={{ fontSize: '1.4rem', lineHeight: 1, fontWeight: 300 }}>
                $35–$60
              </p>
            </div>
          </div>

          {/* Service badges — bottom-right, hidden on small screens */}
          <div
            className="hidden md:flex"
            style={{
              position: 'absolute',
              right: '1.25rem',
              bottom: '1.25rem',
              zIndex: 20,
              gap: '0.5rem',
              flexWrap: 'wrap',
              justifyContent: 'flex-end',
              maxWidth: '14rem',
            }}
          >
            {['Balayage $220', 'Lashes $85+', 'Brows $300+'].map((tag) => (
              <span
                key={tag}
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '9999px',
                  padding: '0.4rem 0.75rem',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  fontFamily: 'var(--font-sans)',
                  whiteSpace: 'nowrap',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
