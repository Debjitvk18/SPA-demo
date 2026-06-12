export default function Introduction() {
  return (
    <section className="section-padding">
      <div
        style={{
          maxWidth: '52rem',
          margin: '0 auto',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingLeft: '1rem',
          paddingRight: '1rem',
        }}
      >
        {/* Badge */}
        <div
          className="glass-pill section-label"
          style={{ marginBottom: '1.5rem' }}
        >
          <span
            style={{
              width: '0.375rem',
              height: '0.375rem',
              borderRadius: '9999px',
              backgroundColor: 'oklch(55% 0.1 50)',
              flexShrink: 0,
            }}
          />
          Independent Langford Salon
        </div>

        {/* Headline with inline images */}
        <h2
          className="font-newsreader"
          style={{
            fontSize: 'clamp(1.75rem, 5vw, 3rem)',
            lineHeight: 1.25,
            letterSpacing: '-0.02em',
            color: 'oklch(25% 0.03 50)',
            fontWeight: 300,
          }}
        >
          We fuse the lion's royal confidence with the owl's precision and wisdom{' '}
          <img
            src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=120"
            alt="Glossy styled hair"
            style={{
              display: 'inline-block',
              height: 'clamp(2rem, 4vw, 3rem)',
              width: 'clamp(2rem, 4vw, 3rem)',
              borderRadius: '9999px',
              objectFit: 'cover',
              verticalAlign: 'middle',
              margin: '0 0.375rem',
              border: '2px solid white',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            }}
          />{' '}
          to create high-end color, cuts, brows, lashes, and beauty details inside a cozy{' '}
          <img
            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=120"
            alt="Salon chair"
            style={{
              display: 'inline-block',
              height: 'clamp(2rem, 4vw, 3rem)',
              width: 'clamp(2rem, 4vw, 3rem)',
              borderRadius: '9999px',
              objectFit: 'cover',
              verticalAlign: 'middle',
              margin: '0 0.375rem',
              border: '2px solid white',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            }}
          />{' '}
          homestyle salon.
        </h2>
      </div>
    </section>
  );
}
