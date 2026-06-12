import { useState } from 'react';
import { Plus } from 'lucide-react';

const faqs = [
  {
    id: 1,
    question: 'Do I need a consultation before booking?',
    answer:
      'Complimentary consultations are recommended for major changes and required for extensions, color corrections, microblading, and services needing a deposit before securing your appointment.',
    defaultOpen: true,
  },
  {
    id: 2,
    question: 'How much will my color service cost?',
    answer:
      'Color pricing depends on your hair length, density, and desired result. Root touch-ups start at $105, full foils from $150–$200, and balayage/ombre at $220. Book a consult for an accurate quote.',
    defaultOpen: false,
  },
  {
    id: 3,
    question: 'Can you work with curly or layered hair?',
    answer:
      'Absolutely. Curly and layered styling is one of our specialties. We shape, layer, and finish for texture, movement, and long-lasting definition suited to your curl pattern.',
    defaultOpen: false,
  },
  {
    id: 4,
    question: 'What extension methods do you offer?',
    answer:
      'We offer tape-in, sewn-in, and microbead extensions. Extensions start at $200–$250 and require a consultation before booking. We also do tinsel at $5/strand.',
    defaultOpen: false,
  },
  {
    id: 5,
    question: 'What are your weekly hours?',
    answer:
      'We are open Tuesday 11–7, Wednesday through Friday 9–7, and Saturday 9–4. We are closed on Sunday and Monday.',
    defaultOpen: false,
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState(1);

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
        {/* Two-column layout: stacked on mobile, side-by-side on lg */}
        <div
          style={{
            display: 'grid',
            gap: '2.5rem',
            gridTemplateColumns: '1fr',
          }}
          className="lg:grid-cols-[5fr_7fr]"
        >

          {/* Left: title & support card */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '2rem',
            }}
          >
            <div>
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
                FAQs
              </div>
              <h2
                className="font-newsreader"
                style={{
                  fontSize: 'clamp(2rem, 6vw, 3.5rem)',
                  fontWeight: 300,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.1,
                }}
              >
                Salon questions, answered
              </h2>
            </div>

            {/* Support image card */}
            <div
              style={{
                position: 'relative',
                borderRadius: '1.75rem',
                overflow: 'hidden',
                backgroundColor: 'black',
                color: 'white',
                padding: '1.5rem',
                aspectRatio: '2/1',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: "url('https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  opacity: 0.3,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)',
                }}
              />
              <p
                style={{
                  position: 'relative',
                  zIndex: 1,
                  fontSize: '0.875rem',
                  lineHeight: 1.65,
                  color: 'rgba(255,255,255,0.9)',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                }}
              >
                Complex color, extensions, corrections, and microblading start with a complimentary consultation.
              </p>
            </div>
          </div>

          {/* Right: FAQ accordion */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  style={{
                    borderRadius: '1.5rem',
                    padding: '1.25rem 1.5rem',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s',
                    backgroundColor: isOpen ? 'oklch(95% 0.02 75)' : 'white',
                    border: isOpen ? 'none' : '1px solid oklch(90% 0.02 75 / 0.6)',
                    boxShadow: isOpen ? 'none' : '0 1px 4px rgba(0,0,0,0.04)',
                  }}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                    }}
                  >
                    <h3
                      className="font-newsreader"
                      style={{
                        fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
                        fontWeight: 300,
                        lineHeight: 1.3,
                        color: isOpen ? 'oklch(55% 0.1 50)' : 'oklch(25% 0.03 50 / 0.8)',
                        flex: 1,
                      }}
                    >
                      {faq.question}
                    </h3>
                    <div
                      style={{
                        width: '2rem',
                        height: '2rem',
                        borderRadius: '9999px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'oklch(55% 0.1 50)',
                        flexShrink: 0,
                        transition: 'transform 0.25s, background-color 0.2s',
                        transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                        backgroundColor: isOpen ? 'white' : 'oklch(95% 0.02 75)',
                        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
                        border: '1px solid oklch(90% 0.02 75 / 0.5)',
                      }}
                    >
                      <Plus size={14} strokeWidth={1.5} />
                    </div>
                  </div>

                  {isOpen && (
                    <div
                      style={{
                        paddingTop: '1rem',
                        fontSize: '0.875rem',
                        color: 'oklch(25% 0.03 50 / 0.7)',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 500,
                        lineHeight: 1.7,
                      }}
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
