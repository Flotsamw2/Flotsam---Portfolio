// SocialProof.jsx — "Ils m'ont fait confiance"
// 4-col grid desktop, 2-col mobile, 8 client cards. Each card opens a modal.

// Per-client modal config:
//   video : embed URL (with ?query so &autoplay=1 appends cleanly). Omit for no-video.
//   ratio : '9/16' (shorts) | '16/9' (regular)
//   cta   : 'project' (scroll to #projects) | 'calendly' (book a call)
//   stats : [{ value, label }] — only used when there's no video (Agencilab)
const CLIENTS = [
  { name: 'Nassim Sahili',  handle: '@NassimSahili',    subs: '1.18M', stat: '+75k vues',   quote: 'Montage du contenu court organique et ads pour le lancement de FITMASS BUILDER', avatar: 'assets/nassimlogo.jpg',
    modal: { video: 'https://www.youtube.com/embed/NWSIueuVam8?rel=0&modestbranding=1', ratio: '9/16', cta: 'calendly' } },
  { name: 'Popcorn',        handle: '@popcornofficiel', subs: '770k',  stat: '+10 projets', quote: "C'est parfait 🙌", avatar: 'assets/popc.jpg',
    modal: { video: 'https://www.youtube.com/embed/yBt9RrIw3m0?rel=0&modestbranding=1', ratio: '9/16', cta: 'project' } },
  { name: 'Bonne Pitance',  handle: '@bonnepitance',    subs: '312k',  stat: '1 projet',    quote: "J'apprécie particulièrement le dévouement que tu as mis dans ce projet !", avatar: 'assets/bpyt.jpg',
    modal: { video: 'https://www.youtube.com/embed/pROIbNvH9-8?rel=0&modestbranding=1', ratio: '16/9', cta: 'calendly' } },
  { name: 'Agencilab',      handle: '@louisesquier',    subs: '273k',  stat: '8 projets',   quote: 'Montage de la formation MEDIA BUYING', avatar: 'assets/agencib.jpg',
    modal: { cta: 'calendly', stats: [{ value: '+8 projets', label: 'Collaboration' }, { value: 'MEDIA BUYING', label: 'Montage de la formation' }] } },
  { name: 'Théo Fernandez', handle: '@AnyoneFrance',    subs: '71.5k', stat: '+1.7M vues',  quote: 'Une vraie écriture visuelle. Mes meilleurs épisodes.', avatar: 'assets/theof.jpg',
    modal: { video: 'https://www.youtube.com/embed/Y4gcH0TBm4o?rel=0&modestbranding=1', ratio: '16/9', cta: 'project' } },
  { name: 'Luz World',      handle: '@luzworlde',       subs: '55.6k', stat: '+217k vues',  quote: 'Montage et création de la stratégie de contenu', avatar: 'assets/gdg.jpg',
    modal: { video: 'https://www.youtube.com/embed/2S6OUPogovY?rel=0&modestbranding=1', ratio: '16/9', cta: 'project' } },
  { name: 'Jungo',          handle: '@im_Jungo',        subs: '48k',   stat: '2 projets',   quote: "Yo ! Putain c'est incroyable ahaha ! J'adore ton style bro !", avatar: 'assets/jungo.jpg',
    modal: { video: 'https://www.youtube.com/embed/GoflOvEx_es?rel=0&modestbranding=1', ratio: '9/16', cta: 'calendly' } },
  { name: 'Ouatdefok',      handle: '@Ouatdefok',       subs: '13.4k', stat: '14 projets',  quote: "J'apprécie le professionnalisme avec lequel tu m'as démarché ainsi que le rendu et la façon dont tu m'as proposé le TOUT !", avatar: 'assets/ouat.png',
    modal: { video: 'https://www.youtube.com/embed/wNvxbu9XIlc?rel=0&modestbranding=1', ratio: '9/16', cta: 'calendly' } },
];

// YoutubeEmbed — lazy facade (thumbnail i.ytimg, iframe loaded on click only).
// NOTE: same pattern as Projects.jsx / Creations.jsx. Duplicated (no ES modules).
function YoutubeEmbed({ url, ratio, title }) {
  const [active, setActive] = React.useState(false);
  const paddingBottom = ratio === '9/16' ? '177.77%' : '56.25%';
  const videoId  = url.match(/embed\/([^?]+)/)?.[1] ?? '';
  const thumb    = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
  const fallback = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div
      style={{
        position: 'relative', width: '100%', paddingBottom, height: 0,
        overflow: 'hidden', cursor: 'pointer', background: '#1A1C22', borderRadius: 8,
      }}
      onClick={() => setActive(true)}
    >
      {active ? (
        <iframe
          src={`${url}&autoplay=1`}
          width="100%" height="100%"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title={title}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
        />
      ) : (
        <>
          <img
            src={thumb}
            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallback; }}
            alt={title}
            loading="lazy"
            width="1280" height="720"
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            display: 'grid', placeItems: 'center',
            background: 'rgba(26,28,34,0.35)',
          }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              border: '1px solid rgba(254,254,254,0.5)',
              background: 'rgba(39,41,50,0.6)',
              display: 'grid', placeItems: 'center',
            }}>
              <svg width="18" height="20" viewBox="0 0 18 20" fill="#FEFEFE" aria-hidden="true">
                <path d="M0 0 L18 10 L0 20 Z"/>
              </svg>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function ClientCard({ c, index, onClick }) {
  const [hover, setHover] = React.useState(false);
  // Deterministic monogram gradient per name
  const hue = (c.name.charCodeAt(0) + c.name.charCodeAt(1) * 3) % 40;
  const monoGrad = `linear-gradient(135deg, hsl(${260 + hue} 60% 35%) 0%, hsl(${240 + hue} 40% 18%) 100%)`;

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}
      style={{
        position: 'relative',
        background: hover ? '#2D2F38' : '#1F212A',
        padding: '28px 24px 24px',
        borderTop: `1px solid ${hover ? '#772CE8' : 'rgba(254,254,254,0.08)'}`,
        transform: hover ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'transform 420ms cubic-bezier(0.65,0,0.35,1), background 280ms, border-color 280ms',
        cursor: 'pointer', overflow: 'hidden',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        height: '100%', minHeight: 240, boxSizing: 'border-box',
      }}
    >
      {/* Violet corner tick on hover (editorial "mark") */}
      <span style={{
        position: 'absolute', right: 0, top: 0, width: 24, height: 1,
        background: '#772CE8',
        transform: hover ? 'translateX(0)' : 'translateX(24px)',
        transition: 'transform 320ms cubic-bezier(0.65,0,0.35,1)',
      }}/>
      <span style={{
        position: 'absolute', right: 0, top: 0, width: 1, height: 24,
        background: '#772CE8',
        transform: hover ? 'translateY(0)' : 'translateY(-24px)',
        transition: 'transform 320ms cubic-bezier(0.65,0,0.35,1) 120ms',
      }}/>

      {/* Avatar + name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
        <div style={{
          width: 46, height: 46, borderRadius: '50%',
          background: c.avatar ? 'transparent' : monoGrad,
          display: 'grid', placeItems: 'center',
          fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: 14,
          color: '#FEFEFE', letterSpacing: '0.04em',
          border: '1px solid rgba(254,254,254,0.08)',
          overflow: 'hidden', flexShrink: 0,
        }}>
          {c.avatar
            ? <img src={c.avatar} alt={`Avatar de ${c.name}`} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
            : c.name.split(' ').map(w => w[0]).slice(0,2).join('')}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{
            fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: 14,
            letterSpacing: '-0.01em', color: '#FEFEFE',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{c.name}</div>
          <div style={{
            fontFamily: 'Satoshi, sans-serif', fontSize: 10, fontWeight: 500,
            letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9A9CA5',
            marginTop: 3,
          }}>{c.handle} · {c.subs}</div>
        </div>
      </div>

      {/* Bottom block — stat chip + CTA */}
      <div>
        {/* Stat chip */}
        <div style={{
          paddingTop: 20,
          borderTop: '1px solid rgba(254,254,254,0.08)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        }}>
          <span style={{
            fontFamily: 'Satoshi, sans-serif', fontWeight: 900, fontSize: 22,
            letterSpacing: '-0.02em', color: hover ? '#FEFEFE' : '#C7C8CE',
            transition: 'color 280ms',
          }}>{c.stat}</span>
          <span style={{
            fontFamily: 'Satoshi, sans-serif', fontSize: 9, fontWeight: 500,
            letterSpacing: '0.24em', textTransform: 'uppercase',
            color: hover ? '#772CE8' : '#6E717D',
            transition: 'color 280ms',
          }}>{`${String(index + 1).padStart(2, '0')} / 08`}</span>
        </div>

        {/* CTA — always visible */}
        <button
          onClick={onClick}
          style={{
            background: hover ? 'rgba(119,44,232,0.12)' : 'transparent',
            border: `1px solid ${hover ? '#772CE8' : 'rgba(254,254,254,0.2)'}`,
            color: '#FEFEFE',
            padding: '10px 16px',
            width: '100%',
            cursor: 'pointer',
            marginTop: 16,
            borderRadius: 2,
            fontFamily: 'Satoshi, sans-serif', fontSize: 11, fontWeight: 500,
            letterSpacing: '0.18em', textTransform: 'uppercase',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            transition: 'background 280ms, border-color 280ms',
          }}
        >
          Voir le travail <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}

function ClientModal({ client, onClose, onSeeProjects }) {
  // Close on Escape
  React.useEffect(() => {
    if (!client) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [client, onClose]);

  if (!client) return null;
  const m = client.modal || {};

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Témoignage de ${client.name}`}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(0,0,0,0.75)',
        display: 'grid', placeItems: 'center',
        padding: 20, boxSizing: 'border-box',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '90%', maxWidth: 560,
          background: '#1F212A',
          borderTop: '3px solid #772CE8',
          borderRadius: 12,
          padding: 32,
          maxHeight: '90vh', overflowY: 'auto',
          boxSizing: 'border-box',
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Fermer"
          style={{
            position: 'absolute', top: 16, right: 16, zIndex: 2,
            width: 36, height: 36, padding: 0,
            display: 'grid', placeItems: 'center',
            background: 'rgba(26,28,34,0.6)',
            border: '1px solid rgba(254,254,254,0.16)',
            borderRadius: '50%', cursor: 'pointer', color: '#FEFEFE',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12"/>
          </svg>
        </button>

        {/* Header — avatar + name + handle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20, paddingRight: 40 }}>
          <div style={{
            width: 48, height: 48, borderRadius: '50%', overflow: 'hidden',
            border: '1px solid rgba(254,254,254,0.1)', flexShrink: 0,
          }}>
            <img src={client.avatar} alt={`Avatar de ${client.name}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{
              fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: 18,
              letterSpacing: '-0.015em', color: '#FEFEFE',
            }}>{client.name}</div>
            <div style={{
              fontFamily: 'Satoshi, sans-serif', fontSize: 10, fontWeight: 500,
              letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9A9CA5', marginTop: 3,
            }}>{client.handle} · {client.subs}</div>
          </div>
        </div>

        {/* Quote */}
        <p style={{
          margin: '0 0 24px', fontSize: 15, lineHeight: 1.6, color: '#C7C8CE',
        }}>« {client.quote} »</p>

        {/* Video OR stats */}
        {m.video ? (
          <YoutubeEmbed url={m.video} ratio={m.ratio} title={`Projet ${client.name}`} />
        ) : (
          <div style={{
            display: 'grid', gap: 16,
            borderTop: '1px solid rgba(254,254,254,0.1)', paddingTop: 24,
          }}>
            {(m.stats || []).map((s) => (
              <div key={s.label}>
                <div style={{
                  fontFamily: 'Satoshi, sans-serif', fontWeight: 900,
                  fontSize: 'clamp(24px, 6vw, 32px)', letterSpacing: '-0.02em',
                  lineHeight: 1.1, color: '#FEFEFE', textTransform: 'uppercase',
                  overflowWrap: 'anywhere',
                }}>{s.value}</div>
                <div style={{
                  marginTop: 8, fontSize: 10, fontWeight: 500,
                  letterSpacing: '0.22em', textTransform: 'uppercase', color: '#9A9CA5',
                }}>{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div style={{ marginTop: 28 }}>
          {m.cta === 'project' ? (
            <TracedButton onClick={onSeeProjects} variant="primary" size="lg" icon="→" fullWidth>
              Voir le projet
            </TracedButton>
          ) : (
            <TracedButton href="https://calendly.com/flotsam-prod/30min" target="_blank" variant="primary" size="lg" icon="→" fullWidth>
              Prendre rendez-vous
            </TracedButton>
          )}
        </div>
      </div>
    </div>
  );
}

function SocialProof() {
  const [openClient, setOpenClient] = React.useState(null);

  // Lock body scroll while the modal is open.
  React.useEffect(() => {
    document.body.style.overflow = openClient ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [openClient]);

  const seeProjects = () => {
    setOpenClient(null);
    const el = document.getElementById('projects');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section data-screen-label="02 Ils m'ont fait confiance" id="temoignages" style={{
      padding: '160px 64px',
      background: '#1A1C22',
      borderBottom: '1px solid rgba(254,254,254,0.06)',
    }}>
      <div style={{ maxWidth: 1440, margin: '0 auto' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          gap: 64, margin: '0 0 80px', flexWrap: 'wrap',
        }}>
          <Reveal delay={120}>
            <h2 style={{
              margin: 0, fontFamily: 'Satoshi, sans-serif',
              fontWeight: 900, fontSize: 'clamp(36px, 10vw, 112px)',
              letterSpacing: '-0.03em', lineHeight: 0.92, maxWidth: '14ch',
            }}>
              Ils m'ont fait<br/><span style={{ color: '#772CE8', fontStyle: 'italic', fontFamily: 'Satoshi, sans-serif' }}>confiance.</span>
            </h2>
          </Reveal>
        </div>

        {/* Grid */}
        <div className="fp-client-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: 0,
          borderLeft: '1px solid rgba(254,254,254,0.06)',
        }}>
          {CLIENTS.map((c, i) => (
            <Reveal key={c.name} delay={Math.min(i, 4) * 90} threshold={0.05}>
              <div style={{
                borderRight: '1px solid rgba(254,254,254,0.06)',
                borderBottom: '1px solid rgba(254,254,254,0.06)',
                height: '100%',
              }}>
                <ClientCard c={c} index={i} onClick={() => setOpenClient(c)} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Modal */}
      <ClientModal client={openClient} onClose={() => setOpenClient(null)} onSeeProjects={seeProjects} />
    </section>
  );
}

Object.assign(window, { SocialProof });
