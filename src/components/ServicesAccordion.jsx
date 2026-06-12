import { useState } from 'react';
import { Sparkles, Sun, Droplet, Plus, Minus, Scissors, Palette, ArrowRight } from 'lucide-react';

const pricingCards = [
  {
    title: 'Haircuts',
    icon: <Scissors size={18} style={{ color: 'oklch(55% 0.1 50)' }} strokeWidth={1.5} />,
    items: [
      { label: "Kids", price: "$30–$45" },
      { label: "Men's", price: "$35" },
      { label: "Women's", price: "$50–$60" },
    ],
    featured: false,
  },
  {
    title: 'Color',
    icon: <Palette size={18} strokeWidth={1.5} />,
    items: [
      { label: "Root touch-up", price: "$105" },
      { label: "Full foils", price: "$150–$200" },
      { label: "Balayage / Ombre", price: "$220" },
    ],
    featured: true,
  },
  {
    title: 'Beauty',
    icon: <Sparkles size={18} style={{ color: 'oklch(55% 0.1 50)' }} strokeWidth={1.5} />,
    items: [
      { label: "Classic lashes", price: "$85" },
      { label: "Microblading", price: "$300" },
      { label: "Micro tattoos", price: "$60+" },
    ],
    featured: false,
  },
];

const accordionItems = [
  {
    id: 1,
    icon: <Sparkles size={22} strokeWidth={1.5} />,
    title: 'Layered cuts & curl styling',
    description: "Kids, men's, and women's cuts with special praise from locals for layered shapes, curly styling, and fast, precise finishing.",
    ctaLabel: 'See haircut pricing',
    sideText: null,
  },
  {
    id: 2,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: 'Color, blonding & balayage',
    description: 'Toners, root touch-ups, foils, solid color, lightening retouches, color corrections, balayage, and ombre.',
    ctaLabel: 'See color pricing',
    sideText: null,
  },
  {
    id: 3,
    icon: <Sun size={22} strokeWidth={1.5} />,
    title: 'Extensions & specialty add-ons',
    description: 'Tape-in, sewn-in, and microbead extensions plus treatments, wash and style, tinsel, braids, and occasion up-dos.',
    ctaLabel: 'See extension pricing',
    sideText: null,
  },
  {
    id: 4,
    icon: <Droplet size={22} strokeWidth={1.5} />,
    title: 'Brows, lashes & micro tattoos',
    description: 'Microblading, ombre brows, powder brows, lash sets, lash lift and tints, waxing, and custom micro tattoos.',
    ctaLabel: 'See beauty pricing',
    sideText: null,
  },
];

export default function ServicesAccordion() {
  const [openId, setOpenId] = useState(1);

  return (
    <section
      id="services"
      className="section-padding"
      style={{ backgroundColor: 'oklch(98% 0.015 75)' }}
    >
      <div
        style={{
          maxWidth: '56rem',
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
            style={{ marginBottom: '0.75rem' }}
          >
            <span
              style={{
                width: '0.375rem',
                height: '0.375rem',
                borderRadius: '9999px',
                backgroundColor: 'oklch(55% 0.1 50)',
              }}
            />
            Service Menu
          </div>
          <h2
            className="font-newsreader"
            style={{
              fontSize: 'clamp(1.875rem, 5vw, 3rem)',
              fontWeight: 300,
              letterSpacing: '-0.02em',
            }}
          >
            Cuts, color, beauty &amp; finishing
          </h2>
        </div>

        {/* Accordion items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {accordionItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                style={{
                  border: '1px solid oklch(90% 0.02 75)',
                  borderRadius: '1.5rem',
                  padding: '1.25rem',
                  backgroundColor: isOpen ? 'white' : 'transparent',
                  cursor: isOpen ? 'default' : 'pointer',
                  transition: 'background-color 0.2s, box-shadow 0.2s',
                  boxShadow: isOpen ? '0 2px 16px rgba(0,0,0,0.06)' : 'none',
                }}
                onClick={() => !isOpen && setOpenId(item.id)}
              >
                {/* Header row */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.875rem',
                      minWidth: 0,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '2.75rem',
                        height: '2.75rem',
                        borderRadius: '9999px',
                        backgroundColor: 'oklch(95% 0.02 75)',
                        color: 'oklch(55% 0.1 50)',
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </div>
                    <h3
                      className="font-newsreader"
                      style={{
                        fontSize: 'clamp(1.1rem, 3vw, 1.625rem)',
                        fontWeight: 300,
                        color: isOpen ? 'oklch(25% 0.03 50)' : 'oklch(25% 0.03 50 / 0.8)',
                        lineHeight: 1.2,
                      }}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <button
                    style={{
                      width: '2.25rem',
                      height: '2.25rem',
                      borderRadius: '9999px',
                      backgroundColor: 'white',
                      border: '1px solid oklch(90% 0.02 75)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'oklch(25% 0.03 50)',
                      cursor: 'pointer',
                      flexShrink: 0,
                      boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
                      transition: 'transform 0.2s',
                      transform: isOpen ? 'rotate(0deg)' : 'rotate(0deg)',
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenId(isOpen ? null : item.id);
                    }}
                    aria-label={isOpen ? 'Collapse' : 'Expand'}
                  >
                    {isOpen
                      ? <Minus size={16} strokeWidth={1.5} />
                      : <Plus size={16} strokeWidth={1.5} />
                    }
                  </button>
                </div>

                {/* Expanded content */}
                {isOpen && (
                  <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid oklch(90% 0.02 75)' }}>
                    <p
                      style={{
                        color: 'oklch(25% 0.03 50 / 0.7)',
                        fontSize: '0.9rem',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 500,
                        lineHeight: 1.65,
                        marginBottom: '1rem',
                        maxWidth: '36rem',
                      }}
                    >
                      {item.description}
                    </p>
                    <a
                      href="#"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        backgroundColor: 'oklch(95% 0.02 75)',
                        color: 'oklch(25% 0.03 50)',
                        padding: '0.625rem 1.125rem',
                        borderRadius: '9999px',
                        fontSize: '0.85rem',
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
                          width: '1.375rem',
                          height: '1.375rem',
                          boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
                        }}
                      >
                        <ArrowRight size={12} strokeWidth={1.5} />
                      </span>
                      {item.ctaLabel}
                    </a>
                  </div>
                )}
              </div>
            );
          })}

          {/* Pricing cards */}
          <div
            style={{
              display: 'grid',
              gap: '0.875rem',
              gridTemplateColumns: '1fr',
              paddingTop: '1.5rem',
            }}
            className="sm:grid-cols-3"
          >
            {pricingCards.map((card) => (
              <div
                key={card.title}
                style={{
                  borderRadius: '1.5rem',
                  padding: '1.25rem',
                  position: 'relative',
                  overflow: 'hidden',
                  backgroundColor: card.featured ? 'oklch(55% 0.1 50)' : 'white',
                  border: card.featured ? 'none' : '1px solid oklch(90% 0.02 75)',
                  boxShadow: card.featured
                    ? '0 16px 40px oklch(55% 0.1 50 / 0.22)'
                    : '0 1px 8px rgba(0,0,0,0.06)',
                  color: card.featured ? 'white' : 'oklch(25% 0.03 50)',
                }}
              >
                {card.featured && (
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
                )}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1rem',
                    position: 'relative',
                  }}
                >
                  <h3
                    className="font-newsreader"
                    style={{ fontSize: '1.375rem', fontWeight: 300 }}
                  >
                    {card.title}
                  </h3>
                  {card.icon}
                </div>
                <ul
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.625rem',
                    position: 'relative',
                  }}
                >
                  {card.items.map((item) => (
                    <li
                      key={item.label}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.875rem',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 500,
                        color: card.featured ? 'rgba(255,255,255,0.8)' : 'oklch(25% 0.03 50 / 0.7)',
                      }}
                    >
                      <span>{item.label}</span>
                      <strong>{item.price}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p
            style={{
              textAlign: 'center',
              fontSize: '0.75rem',
              color: 'oklch(25% 0.03 50 / 0.5)',
              fontFamily: 'var(--font-sans)',
              fontWeight: 500,
              paddingTop: '0.5rem',
              lineHeight: 1.6,
            }}
          >
            Prices may change with hair type, density, corrections, extensions, and deposit-based consultation services.
          </p>
        </div>
      </div>
    </section>
  );
}
