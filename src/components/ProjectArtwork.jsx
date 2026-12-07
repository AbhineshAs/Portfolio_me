export function ProjectArtwork({ type, accent = '#ffff1f', title = '' }) {
  return (
    <div
      style={{
        inlineSize: '100%',
        blockSize: '100%',
        background: `radial-gradient(circle at 80% 20%, ${accent}22 0%, transparent 55%), linear-gradient(155deg, #16202c 0%, #0e151d 100%)`,
        padding: 'clamp(1.25rem, 3vw, 2.5rem)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
      }}
      aria-label={title ? `${title} visual preview` : 'Project visual preview'}
    >
      {/* Top technical chrome bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.4rem 0.75rem',
          fontFamily: 'var(--font-mono)',
          fontSize: 'clamp(0.62rem, 1.4vw, 0.7rem)',
          color: 'rgba(255,255,255,0.55)',
          letterSpacing: '0.06em',
        }}
      >
        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
          <span
            style={{
              inlineSize: '7px',
              blockSize: '7px',
              borderRadius: '50%',
              backgroundColor: accent,
            }}
          />
          <span>SPRING / REACT ARCHITECTURE</span>
        </div>
        <span>SYS.200 OK</span>
      </div>

      {/* Center UI Wireframe Illustration tailored by type */}
      <div
        style={{
          marginBlock: 'auto',
          paddingBlock: '1.25rem',
        }}
      >
        {type === 'food' && (
          <svg viewBox="0 0 420 220" width="100%" aria-hidden="true">
            <rect x="8" y="10" width="404" height="200" rx="12" fill="#0e151d" stroke="rgba(255,255,255,0.16)" />
            <rect x="26" y="30" width="160" height="16" rx="4" fill={accent} fillOpacity="0.9" />
            <rect x="26" y="58" width="120" height="10" rx="3" fill="rgba(255,255,255,0.22)" />
            <rect x="26" y="88" width="175" height="96" rx="8" fill="#151d27" stroke="rgba(255,255,255,0.12)" />
            <circle cx="62" cy="122" r="18" fill={accent} fillOpacity="0.22" stroke={accent} />
            <rect x="92" y="110" width="88" height="10" rx="3" fill="rgba(255,255,255,0.75)" />
            <rect x="92" y="128" width="60" height="8" rx="3" fill="rgba(255,255,255,0.3)" />
            <rect x="42" y="156" width="142" height="14" rx="7" fill={accent} />
            {/* Order tracking stepper */}
            <rect x="220" y="30" width="172" height="154" rx="8" fill="#151d27" stroke="rgba(255,255,255,0.12)" />
            <text x="236" y="54" fill="#8a9099" fontSize="9" fontFamily="monospace">LIVE ORDER TRACKER</text>
            <line x1="250" y1="74" x2="250" y2="162" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
            <circle cx="250" cy="78" r="6" fill={accent} />
            <circle cx="250" cy="118" r="6" fill={accent} />
            <circle cx="250" cy="158" r="6" fill="#0e151d" stroke={accent} strokeWidth="2" />
            <rect x="268" y="73" width="96" height="9" rx="3" fill="rgba(255,255,255,0.8)" />
            <rect x="268" y="113" width="84" height="9" rx="3" fill="rgba(255,255,255,0.6)" />
            <rect x="268" y="153" width="70" height="9" rx="3" fill="rgba(255,255,255,0.28)" />
          </svg>
        )}

        {type === 'kanchi' && (
          <svg viewBox="0 0 420 220" width="100%" aria-hidden="true">
            <rect x="8" y="10" width="404" height="200" rx="12" fill="#0e151d" stroke="rgba(255,255,255,0.16)" />
            <rect x="26" y="28" width="110" height="164" rx="8" fill="#151d27" stroke="rgba(255,255,255,0.12)" />
            <rect x="38" y="42" width="86" height="92" rx="6" fill={accent} fillOpacity="0.2" stroke={accent} />
            <rect x="38" y="146" width="68" height="9" rx="3" fill="rgba(255,255,255,0.8)" />
            <rect x="38" y="162" width="46" height="8" rx="3" fill={accent} />
            <rect x="150" y="28" width="110" height="164" rx="8" fill="#151d27" stroke="rgba(255,255,255,0.12)" />
            <rect x="162" y="42" width="86" height="92" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" />
            <rect x="162" y="146" width="74" height="9" rx="3" fill="rgba(255,255,255,0.8)" />
            <rect x="162" y="162" width="52" height="8" rx="3" fill="rgba(255,255,255,0.4)" />
            {/* Razorpay checkout panel */}
            <rect x="274" y="28" width="118" height="164" rx="8" fill="#1b2532" stroke={accent} strokeOpacity="0.6" />
            <text x="288" y="52" fill={accent} fontSize="9" fontFamily="monospace">SHOPIFY + PAY</text>
            <rect x="288" y="68" width="90" height="12" rx="3" fill="rgba(255,255,255,0.2)" />
            <rect x="288" y="90" width="90" height="12" rx="3" fill="rgba(255,255,255,0.14)" />
            <rect x="288" y="114" width="90" height="12" rx="3" fill="rgba(255,255,255,0.14)" />
            <rect x="288" y="148" width="90" height="26" rx="13" fill={accent} />
          </svg>
        )}

        {type === 'crm' && (
          <svg viewBox="0 0 420 220" width="100%" aria-hidden="true">
            <rect x="8" y="10" width="404" height="200" rx="12" fill="#0e151d" stroke="rgba(255,255,255,0.16)" />
            <rect x="24" y="28" width="88" height="164" rx="6" fill="#151d27" />
            <rect x="36" y="46" width="64" height="10" rx="3" fill={accent} />
            <rect x="36" y="70" width="56" height="8" rx="3" fill="rgba(255,255,255,0.3)" />
            <rect x="36" y="88" width="60" height="8" rx="3" fill="rgba(255,255,255,0.2)" />
            <rect x="36" y="106" width="48" height="8" rx="3" fill="rgba(255,255,255,0.2)" />
            {/* Pipeline columns */}
            <rect x="128" y="28" width="82" height="164" rx="6" fill="#151d27" stroke="rgba(255,255,255,0.1)" />
            <rect x="138" y="42" width="62" height="28" rx="4" fill="#1b2532" stroke={accent} strokeOpacity="0.5" />
            <rect x="138" y="80" width="62" height="28" rx="4" fill="#1b2532" />
            <rect x="138" y="118" width="62" height="28" rx="4" fill="#1b2532" />
            <rect x="222" y="28" width="82" height="164" rx="6" fill="#151d27" stroke="rgba(255,255,255,0.1)" />
            <rect x="232" y="42" width="62" height="36" rx="4" fill={accent} fillOpacity="0.18" stroke={accent} />
            <rect x="232" y="88" width="62" height="28" rx="4" fill="#1b2532" />
            <rect x="316" y="28" width="80" height="164" rx="6" fill="#151d27" stroke="rgba(255,255,255,0.1)" />
            <path d="M328 148 L345 120 L362 132 L384 82" fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="384" cy="82" r="4" fill={accent} />
          </svg>
        )}

        {type === 'petshop' && (
          <svg viewBox="0 0 420 220" width="100%" aria-hidden="true">
            <rect x="8" y="10" width="404" height="200" rx="12" fill="#0e151d" stroke="rgba(255,255,255,0.16)" />
            <rect x="26" y="28" width="236" height="164" rx="8" fill="#151d27" stroke="rgba(255,255,255,0.12)" />
            <rect x="42" y="44" width="96" height="62" rx="6" fill={accent} fillOpacity="0.2" stroke={accent} />
            <rect x="150" y="44" width="96" height="62" rx="6" fill="rgba(255,255,255,0.06)" />
            <rect x="42" y="118" width="96" height="58" rx="6" fill="rgba(255,255,255,0.06)" />
            <rect x="150" y="118" width="96" height="58" rx="6" fill={accent} fillOpacity="0.12" />
            {/* Admin schema panel */}
            <rect x="276" y="28" width="116" height="164" rx="8" fill="#151d27" stroke="rgba(255,255,255,0.12)" />
            <text x="290" y="50" fill={accent} fontSize="9" fontFamily="monospace">ADMIN &amp; MYSQL</text>
            <rect x="290" y="64" width="88" height="18" rx="4" fill="rgba(255,255,255,0.08)" />
            <rect x="290" y="90" width="88" height="18" rx="4" fill="rgba(255,255,255,0.08)" />
            <rect x="290" y="116" width="88" height="18" rx="4" fill="rgba(255,255,255,0.08)" />
            <rect x="290" y="150" width="88" height="24" rx="12" fill={accent} />
          </svg>
        )}

        {type === 'facedetect' && (
          <svg viewBox="0 0 420 220" width="100%" aria-hidden="true">
            <rect x="8" y="10" width="404" height="200" rx="12" fill="#0e151d" stroke="rgba(255,255,255,0.16)" />
            {/* Biometric scan frame */}
            <rect x="130" y="30" width="160" height="160" rx="16" fill="#151d27" stroke="rgba(255,255,255,0.15)" />
            <path d="M150 64 V48 H166 M254 48 H270 V64 M150 156 V172 H166 M254 172 H270 V156" fill="none" stroke={accent} strokeWidth="2.5" />
            <circle cx="210" cy="100" r="24" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
            <path d="M174 152 C180 132 240 132 246 152" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
            <line x1="145" y1="108" x2="275" y2="108" stroke={accent} strokeWidth="1.5" strokeDasharray="4 4" />
            <text x="30" y="112" fill={accent} fontSize="9" fontFamily="monospace">AUTH: VERIFIED</text>
            <text x="306" y="112" fill="#8a9099" fontSize="9" fontFamily="monospace">SESSION_OK</text>
          </svg>
        )}

        {(type === 'beemagic' || type === 'whitetrack' || type === 'whiteaurax' || type === 'touchgo') && (
          <svg viewBox="0 0 420 220" width="100%" aria-hidden="true">
            <rect x="8" y="10" width="404" height="200" rx="12" fill="#0e151d" stroke="rgba(255,255,255,0.16)" />
            <rect x="28" y="30" width="364" height="28" rx="6" fill="#151d27" />
            <circle cx="46" cy="44" r="5" fill={accent} />
            <rect x="64" y="40" width="90" height="8" rx="3" fill="rgba(255,255,255,0.65)" />
            <rect x="28" y="72" width="174" height="118" rx="8" fill="#151d27" stroke="rgba(255,255,255,0.1)" />
            <rect x="44" y="90" width="118" height="14" rx="4" fill={accent} />
            <rect x="44" y="114" width="140" height="9" rx="3" fill="rgba(255,255,255,0.35)" />
            <rect x="44" y="130" width="110" height="9" rx="3" fill="rgba(255,255,255,0.22)" />
            <rect x="44" y="152" width="76" height="22" rx="11" fill="none" stroke={accent} strokeWidth="1.5" />
            <rect x="216" y="72" width="176" height="118" rx="8" fill="#151d27" stroke="rgba(255,255,255,0.1)" />
            <rect x="232" y="88" width="144" height="44" rx="6" fill={accent} fillOpacity="0.16" stroke={accent} strokeOpacity="0.6" />
            <rect x="232" y="144" width="66" height="30" rx="5" fill="#1b2532" />
            <rect x="310" y="144" width="66" height="30" rx="5" fill="#1b2532" />
          </svg>
        )}
      </div>

      {/* Bottom tech tags */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.68rem',
          color: 'rgba(255,255,255,0.48)',
        }}
      >
        <span>REST API / MYSQL / UI</span>
        <span style={{ color: accent }}>CASE STUDY ↗</span>
      </div>
    </div>
  )
}
