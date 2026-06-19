import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Лист із Орлиного Гнізда | 319 р. до н.е.',
  description: 'Послання з непереможного Термессосу — 319 рік до нашої ери',
}

// ─── SVG Art Elements ─────────────────────────────────────────────────────────

function EagleSVG() {
  return (
    <svg viewBox="0 0 200 185" width="170" height="157" aria-hidden="true">
      {/* Crest feathers */}
      <path d="M 90,20 C 88,7 92,1 96,11" stroke="#5a2005" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 100,16 C 100,3 104,-1 106,10" stroke="#5a2005" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M 110,20 C 112,7 109,1 105,11" stroke="#5a2005" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Head */}
      <circle cx="100" cy="36" r="21" fill="#5a2005" />
      {/* Hooked beak */}
      <path d="M 100,42 L 120,49 L 113,59 L 100,54 Z" fill="#b8860b" />
      {/* Eye */}
      <circle cx="111" cy="32" r="6.5" fill="#c49a2a" />
      <circle cx="112" cy="32" r="3.5" fill="#180800" />
      <circle cx="113" cy="31" r="1.2" fill="#c49a2a" />
      {/* Neck */}
      <path d="M 83,55 C 83,46 88,39 100,36 C 112,39 117,46 117,55 L 117,74 L 83,74 Z" fill="#5a2005" />
      {/* Body */}
      <ellipse cx="100" cy="100" rx="22" ry="31" fill="#5a2005" />
      {/* Breast feather texture */}
      <path d="M 84,82 C 90,87 100,89 116,82" stroke="#3a1205" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M 82,92 C 88,98 100,100 118,92" stroke="#3a1205" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M 82,102 C 88,108 100,110 118,102" stroke="#3a1205" strokeWidth="1.5" fill="none" opacity="0.5" />
      {/* LEFT WING upper sweep */}
      <path d="M 83,72 C 68,58 46,43 12,32 C 6,44 22,54 44,64 C 22,68 8,80 12,94 C 32,82 56,76 80,84 Z" fill="#5a2005" />
      {/* Left wing feather detail lines */}
      <path d="M 81,70 C 60,59 36,47 14,40" stroke="#3a1205" strokeWidth="1.5" fill="none" opacity="0.55" />
      <path d="M 78,78 C 54,72 26,70 8,74" stroke="#3a1205" strokeWidth="1.5" fill="none" opacity="0.55" />
      <path d="M 80,84 C 56,84 28,88 10,94" stroke="#3a1205" strokeWidth="1.5" fill="none" opacity="0.55" />
      {/* RIGHT WING upper sweep */}
      <path d="M 117,72 C 132,58 154,43 188,32 C 194,44 178,54 156,64 C 178,68 192,80 188,94 C 168,82 144,76 120,84 Z" fill="#5a2005" />
      {/* Right wing feather detail lines */}
      <path d="M 119,70 C 140,59 164,47 186,40" stroke="#3a1205" strokeWidth="1.5" fill="none" opacity="0.55" />
      <path d="M 122,78 C 146,72 174,70 192,74" stroke="#3a1205" strokeWidth="1.5" fill="none" opacity="0.55" />
      <path d="M 120,84 C 144,84 172,88 190,94" stroke="#3a1205" strokeWidth="1.5" fill="none" opacity="0.55" />
      {/* TAIL FEATHERS */}
      <path d="M 84,128 L 77,156 L 85,150 L 90,157 L 97,150 L 100,157 L 103,150 L 110,157 L 115,150 L 123,156 L 116,128 Z" fill="#5a2005" />
      <line x1="88" y1="128" x2="82" y2="153" stroke="#3a1205" strokeWidth="1.2" opacity="0.65" />
      <line x1="95" y1="128" x2="93" y2="155" stroke="#3a1205" strokeWidth="1.2" opacity="0.65" />
      <line x1="100" y1="128" x2="100" y2="155" stroke="#3a1205" strokeWidth="1.2" opacity="0.65" />
      <line x1="105" y1="128" x2="107" y2="155" stroke="#3a1205" strokeWidth="1.2" opacity="0.65" />
      <line x1="112" y1="128" x2="118" y2="153" stroke="#3a1205" strokeWidth="1.2" opacity="0.65" />
      {/* LEFT TALON */}
      <path d="M 88,128 L 76,154" stroke="#5a2005" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M 76,154 L 67,162 M 76,154 L 72,164 M 76,154 L 80,163" stroke="#5a2005" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* RIGHT TALON */}
      <path d="M 112,128 L 124,154" stroke="#5a2005" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M 124,154 L 133,162 M 124,154 L 128,164 M 124,154 L 120,163" stroke="#5a2005" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Thunderbolts of Zeus */}
      <path d="M 76,160 L 84,168 L 79,172 L 90,178" stroke="#b8860b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 124,160 L 116,168 L 121,172 L 110,178" stroke="#b8860b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function RosetteSVG({ size = 44, id }: { size?: number; id: string }) {
  const angles = [0, 60, 120, 180, 240, 300]
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} aria-hidden="true">
      <defs>
        <radialGradient id={`rg-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a04820" />
          <stop offset="100%" stopColor="#5a2005" />
        </radialGradient>
      </defs>
      <g fill={`url(#rg-${id})`}>
        {angles.map((angle) => (
          <g key={angle} transform={`rotate(${angle}, 30, 30)`}>
            <ellipse cx="30" cy="17" rx="7" ry="13" opacity="0.88" />
          </g>
        ))}
        <circle cx="30" cy="30" r="9.5" />
      </g>
      <circle cx="30" cy="30" r="28.5" fill="none" stroke="#7a3a0a" strokeWidth="1.5" />
      <circle cx="30" cy="30" r="30" fill="none" stroke="#7a3a0a" strokeWidth="0.5" opacity="0.5" />
    </svg>
  )
}

function LabrysSVG({ size = 32 }: { size?: number }) {
  return (
    <svg viewBox="0 0 56 88" width={size} height={Math.round(size * 1.57)} aria-hidden="true">
      <rect x="26" y="2" width="6" height="84" rx="3" fill="#7a3a0a" />
      <circle cx="29" cy="3" r="4.5" fill="#7a3a0a" />
      <circle cx="29" cy="85" r="4.5" fill="#7a3a0a" />
      <path d="M 29,26 C 6,16 1,37 7,52 C 14,42 24,35 29,39 Z" fill="#7a3a0a" />
      <path d="M 29,26 C 52,16 57,37 51,52 C 44,42 34,35 29,39 Z" fill="#7a3a0a" />
      <path d="M 29,28 C 20,24 10,32 7,46" stroke="#4a1a00" strokeWidth="1.5" fill="none" opacity="0.45" />
      <path d="M 29,28 C 38,24 48,32 51,46" stroke="#4a1a00" strokeWidth="1.5" fill="none" opacity="0.45" />
    </svg>
  )
}

function HorseSVG() {
  return (
    <svg viewBox="0 0 130 100" width="90" height="69" aria-hidden="true">
      {/* Body (galloping) */}
      <ellipse cx="65" cy="60" rx="38" ry="22" fill="#5a2005" />
      {/* Neck */}
      <path d="M 86,44 C 90,30 95,24 92,19 C 87,27 82,34 80,46 Z" fill="#5a2005" />
      {/* Head */}
      <ellipse cx="97" cy="15" rx="15" ry="10" transform="rotate(-20, 97, 15)" fill="#5a2005" />
      {/* Mane */}
      <path d="M 88,24 C 84,15 80,11 78,15 C 81,20 84,26 86,34 Z" fill="#5a2005" />
      {/* Ear */}
      <path d="M 90,7 L 86,0 L 83,7 Z" fill="#5a2005" />
      {/* Eye */}
      <circle cx="102" cy="12" r="2.5" fill="#c49a2a" />
      {/* Nostril */}
      <ellipse cx="110" cy="19" rx="2" ry="1.5" transform="rotate(-20, 110, 19)" fill="#3a1005" opacity="0.5" />
      {/* Front legs (extended, galloping) */}
      <path d="M 78,80 L 68,98 L 62,100 L 62,98 L 70,96 L 78,80" fill="#5a2005" />
      <path d="M 88,80 L 94,96 L 100,98 L 100,96 L 94,94 L 88,80" fill="#5a2005" />
      {/* Back legs */}
      <path d="M 42,78 L 32,94 L 28,96 L 28,94 L 34,92 L 42,78" fill="#5a2005" />
      <path d="M 54,78 L 58,96 L 64,98 L 64,96 L 58,94 L 54,78" fill="#5a2005" />
      {/* Tail (flowing) */}
      <path d="M 26,56 C 12,48 4,56 8,66 C 14,56 22,54 26,62 Z" fill="#5a2005" />
    </svg>
  )
}

function MountainSVG() {
  return (
    <svg viewBox="0 0 800 100" width="100%" height="90" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {/* Distant ridge */}
      <path d="M 0,100 L 0,82 L 55,48 L 95,66 L 145,28 L 195,58 L 245,38 L 295,68 L 365,20 L 425,52 L 475,30 L 535,62 L 592,40 L 652,74 L 705,50 L 765,80 L 800,68 L 800,100 Z" fill="#7a3a0a" opacity="0.22" />
      {/* Middle ridge */}
      <path d="M 0,100 L 0,90 L 72,64 L 115,80 L 185,52 L 238,74 L 285,58 L 375,90 L 435,66 L 495,80 L 562,60 L 622,84 L 685,66 L 762,92 L 800,82 L 800,100 Z" fill="#5a2005" opacity="0.30" />
      {/* SOLYMOS — dominant central peak */}
      <path d="M 268,100 L 380,8 L 492,100 Z" fill="#5a2005" opacity="0.58" />
      {/* Temple/ruins atop Solymos */}
      <rect x="368" y="40" width="12" height="15" fill="#b8860b" opacity="0.55" />
      <path d="M 364,40 L 374,30 L 384,40 Z" fill="#b8860b" opacity="0.55" />
      <line x1="368" y1="40" x2="368" y2="55" stroke="#8b6010" strokeWidth="1" opacity="0.5" />
      <line x1="374" y1="40" x2="374" y2="55" stroke="#8b6010" strokeWidth="1" opacity="0.5" />
      <line x1="380" y1="40" x2="380" y2="55" stroke="#8b6010" strokeWidth="1" opacity="0.5" />
      {/* Front foothills */}
      <path d="M 0,100 L 0,96 L 110,82 L 170,92 L 260,78 L 340,96 L 440,82 L 510,96 L 600,84 L 690,98 L 800,88 L 800,100 Z" fill="#3a1205" opacity="0.45" />
    </svg>
  )
}

function DiamondBorder({ id }: { id: string }) {
  return (
    <svg width="100%" height="26" aria-hidden="true" style={{ display: 'block' }}>
      <defs>
        <pattern id={`dp-${id}`} x="0" y="0" width="26" height="26" patternUnits="userSpaceOnUse">
          <polygon points="13,4 20,13 13,22 6,13" fill="#7a3a0a" />
        </pattern>
      </defs>
      <line x1="0" y1="2" x2="100%" y2="2" stroke="#7a3a0a" strokeWidth="2.5" />
      <rect x="0" y="4" width="100%" height="18" fill={`url(#dp-${id})`} />
      <line x1="0" y1="24" x2="100%" y2="24" stroke="#7a3a0a" strokeWidth="2.5" />
    </svg>
  )
}

function SectionDivider({ id }: { id: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '22px 0' }}>
      <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, #7a3a0a 30%, #7a3a0a 70%, transparent)' }} />
      <RosetteSVG size={22} id={`${id}-a`} />
      <RosetteSVG size={22} id={`${id}-b`} />
      <RosetteSVG size={22} id={`${id}-c`} />
      <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, #7a3a0a 30%, #7a3a0a 70%, transparent)' }} />
    </div>
  )
}

// ─── Responsive CSS ───────────────────────────────────────────────────────────
function ResponsiveStyles() {
  return (
    <style>{`
      .termessos-inner-pad { padding: 24px 40px 0; box-sizing: border-box; }
      .termessos-bottom-pad { padding: 0 40px; }
      .horse-row { display: flex; align-items: flex-start; gap: 20px; margin: 0 0 16px; }
      @media (max-width: 640px) {
        .termessos-inner-pad { padding: 16px 16px 0; }
        .termessos-bottom-pad { padding: 0 16px; }
        .horse-row { flex-direction: column; align-items: center; }
      }
    `}</style>
  )
}

// ─── Shared inline styles ──────────────────────────────────────────────────────
const bodyP: React.CSSProperties = {
  fontSize: 'clamp(1.05rem, 2.2vw, 1.22rem)',
  lineHeight: '1.9',
  color: '#1e0c00',
  margin: '0 0 18px',
  textAlign: 'justify',
  hyphens: 'auto',
}

const em: React.CSSProperties = {
  color: '#6b1800',
  fontWeight: 700,
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function TermessosPage() {
  return (
    <>
    <ResponsiveStyles />
    <div
      lang="uk"
      style={{
        minHeight: '100vh',
        background:
          'radial-gradient(ellipse at 25% 35%, #d8ba88 0%, #c4985e 45%, #a87840 80%, #906030 100%)',
        padding: '28px 16px 48px',
        fontFamily:
          'var(--font-cormorant), "Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif',
      }}
    >
      {/* Outer stone vignette */}
      <div
        style={{
          minHeight: '100%',
          backgroundImage:
            'radial-gradient(ellipse at 80% 75%, rgba(80,30,5,0.18) 0%, transparent 55%), radial-gradient(ellipse at 10% 10%, rgba(100,60,10,0.12) 0%, transparent 50%)',
        }}
      >
        {/* ── Main tablet ────────────────────────────────────────────────── */}
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            background:
              'linear-gradient(168deg, #f2e0ba 0%, #ead3a0 25%, #e4cb90 55%, #dcc282 100%)',
            boxShadow:
              'inset 0 0 100px rgba(110,50,10,0.14), 5px 6px 0 rgba(80,30,5,0.28), 10px 12px 0 rgba(60,20,0,0.18), 14px 18px 36px rgba(50,15,0,0.42)',
            border: '2.5px solid #7a3a0a',
            outline: '7px solid rgba(122,58,10,0.18)',
            outlineOffset: '5px',
            position: 'relative',
          }}
        >
          {/* Inner inset border */}
          <div
            style={{
              margin: '14px',
              border: '1.5px solid rgba(122,58,10,0.5)',
            }}
          >
            <div className="termessos-inner-pad">
              {/* ── TOP DIAMOND BORDER ── */}
              <DiamondBorder id="top" />

              {/* ── HEADER ── */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  margin: '20px 0 8px',
                }}
              >
                {/* Eagle flanked by rosettes */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '16px',
                    flexWrap: 'wrap',
                  }}
                >
                  <RosetteSVG size={48} id="h1" />
                  <EagleSVG />
                  <RosetteSVG size={48} id="h2" />
                </div>

                {/* Ornamental line below eagle */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    width: '100%',
                    margin: '10px 0 6px',
                  }}
                >
                  <div style={{ flex: 1, height: '2px', background: '#7a3a0a' }} />
                  <LabrysSVG size={22} />
                  <LabrysSVG size={22} />
                  <LabrysSVG size={22} />
                  <div style={{ flex: 1, height: '2px', background: '#7a3a0a' }} />
                </div>

                {/* Title */}
                <h1
                  style={{
                    textAlign: 'center',
                    fontSize: 'clamp(1.7rem, 4.5vw, 2.9rem)',
                    fontWeight: 700,
                    color: '#1e0800',
                    margin: '10px 0 4px',
                    lineHeight: 1.15,
                    letterSpacing: '0.04em',
                    textShadow: '1px 1px 4px rgba(80,20,0,0.2)',
                  }}
                >
                  Лист із Орлиного Гнізда
                </h1>

                <p
                  style={{
                    textAlign: 'center',
                    fontSize: 'clamp(1rem, 2.5vw, 1.35rem)',
                    fontStyle: 'italic',
                    color: '#6b2000',
                    margin: '0 0 14px',
                    letterSpacing: '0.08em',
                  }}
                >
                  319 рік до нашої ери
                </p>

                {/* Divider with rosettes */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    width: '100%',
                    margin: '4px 0 20px',
                  }}
                >
                  <div style={{ flex: 1, height: '2px', background: '#7a3a0a' }} />
                  <RosetteSVG size={32} id="t1" />
                  <RosetteSVG size={40} id="t2" />
                  <RosetteSVG size={32} id="t3" />
                  <div style={{ flex: 1, height: '2px', background: '#7a3a0a' }} />
                </div>
              </div>

              {/* ── SECTION 1: Greeting & context ── */}
              <p style={bodyP}>
                Вітаю тебе, Еліно! Я бачу, ви з Селімом сьогодні піднімаєтеся нашою стежкою.
              </p>
              <p style={bodyP}>
                Я розповідаю тобі цю історію з глибини віків. За вашим літочисленням зараз{' '}
                <strong style={em}>319 рік до нашої ери</strong>. Великий Іскандер (Олександр
                Македонський) помер кілька років тому, і зараз його генерали розривають світ на
                шматки, б&apos;ючись за владу. Світ навколо нас палає.
              </p>

              <SectionDivider id="s1" />

              {/* ── SECTION 2: Alexander story ── */}
              <p style={bodyP}>
                До речі, про Іскандера... Той самий, якого ви називаєте «Великим», який підкорив
                півсвіту? Якось він прийшов і до наших воріт. Постояв унизу, подивився на наші
                неприступні скелі... Зрозумів, що ніколи не зможе нас здолати і залишить половину
                своєї могутньої армії в цих горах. І що він зробив? Підібгав хвіст, розвернувся і
                пішов геть ні з чим! Людина, яка підкорила весь світ, виявилася абсолютно
                безсилою перед Термессосом. Ми досі сміємося з цього.
              </p>
              <p style={bodyP}>
                Поки мої руки та руки моїх братів висікають у скелі гробницю для зрадженого
                полководця Алкети, інші народи теж творять свою історію. Рим, яким ви так
                захоплюєтесь — це поки що лише молоде місто на заході, яке воює з місцевими
                племенами за контроль над своїм півостровом. У Єгипті хитрий генерал Птолемей
                щойно захопив владу.
              </p>

              <SectionDivider id="s2" />

              {/* ── SECTION 3: Scythians / Ukraine ── */}
              <p style={bodyP}>
                Але тебе, напевно, цікавить, хто живе на твоїй рідній землі, поки ми ховаємося в
                цих горах?
              </p>

              {/* Horse illustration aligned with text */}
              <div className="horse-row">
                <div style={{ flexShrink: 0, paddingTop: '4px', opacity: 0.85 }}>
                  <HorseSVG />
                </div>
                <p style={{ ...bodyP, margin: 0 }}>
                  Там, де зараз твоя Україна і твоє Запоріжжя, навколо великої річки Борисфен
                  (так ми називаємо Дніпро), панують{' '}
                  <strong style={em}>Скіфи (Скіфи)</strong>. О, ми добре знаємо про цих
                  володарів степу! Вони такі ж дикі та вільні на своїх безкраїх рівнинах, як
                  ми — на наших неприступних скелях. Вони не будують кам&apos;яних фортець, але їхні
                  вершники швидкі, як вітер, а їхнє золото засліплює очі. Як і ми, пісідійці,
                  скіфи ніколи не схиляють голови перед імперіями. Здається, незламний дух твого
                  Запоріжжя зародився ще тоді, під копитами скіфських коней.
                </p>
              </div>

              <SectionDivider id="s3" />

              {/* ── SECTION 4: Travels & heritage ── */}
              <p style={bodyP}>
                Я знаю, що ви багато подорожували. Ви гуляли мармуровими вулицями{' '}
                <strong style={em}>Перге</strong> та <strong style={em}>Сіде</strong>. Ви бачили
                гавані <strong style={em}>Фазеліса</strong> та <strong style={em}>Міри</strong>.
                Ті люди — торговці, діти моря. Вони відкривають свої ворота кожному, хто приносить
                золото. Але ми не такі. Наші вени зберігають найдавнішу кров Анатолії. Ми —
                нащадки <strong style={em}>лувійців</strong>, «Людей Світла». Поки греки будували
                свої колонії на берегах, наші пращури вже тисячоліттями розмовляли з гірськими
                вітрами.
              </p>
              <p style={bodyP}>
                А як щодо інших наших сусідів? Ви були в{' '}
                <strong style={em}>Сагалассосі</strong>. Вони теж пісідійці, як і ми, але їх
                розпестили розкішні фонтани та багатство. Вони обрали комфорт, а ми — свободу.
                І, звісно, <strong style={em}>Кібіра</strong>... На їхніх аренах б&apos;ються
                справжні воїни, і на їхніх вулицях досі можна почути нашу рідну мову солімів.
              </p>

              <SectionDivider id="s4" />

              {/* ── SECTION 5: Termessos theater / Zeus ── */}
              <p style={bodyP}>
                Сьогодні ви в нашому домі — у непереможному Термессосі. Коли підніметеся до нашого
                театру, сідайте на найвищі сходинки. Налийте собі вашого гарячого напою, який ви
                називаєте кавою. Подивіться прямо перед собою на ту величну вершину. Ви називаєте
                її горою Гюллюк, але її справжнє ім&apos;я — <strong style={em}>Солімос</strong>. І ця
                вершина — трон нашого головного бога, володаря гір{' '}
                <strong style={em}>Зевса Солімейського</strong>.
              </p>
              <p style={bodyP}>
                Якщо під час вашого кавування раптом подує різкий вітер або перекине вашу чашку,
                не гнівайтесь! Це, мабуть, старий Солімей відчув аромат вашого напою і просто
                вимагає свою частку. Раніше ми виливали на землю трохи вина для богів, тож,
                можливо, і вам варто хлюпнути йому краплю кави, щоб задобрити діда!
              </p>
              <p style={bodyP}>
                Подивіться на долину внизу і відчуйте вітер. Згадайте вільних скіфів твого
                Запоріжжя та непокірних лувійців цих гір.
              </p>

              <SectionDivider id="s5" />

              {/* ── CLOSING ── */}
              <p style={bodyP}>
                І знаєш що, Еліно? Я дивлюся на Селіма і бачу в ньому щось знайоме. Здається,
                крапля нашої лувійської крові якимось чином пережила ці 2300 років і дісталася
                до нього.
              </p>

              <p
                style={{
                  ...bodyP,
                  fontSize: 'clamp(1.3rem, 3vw, 1.75rem)',
                  fontWeight: 700,
                  fontStyle: 'italic',
                  textAlign: 'center',
                  color: '#1e0800',
                  margin: '24px 0 28px',
                  letterSpacing: '0.03em',
                }}
              >
                Ласкаво просимо додому.
              </p>

              {/* Bottom ornamental row */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  margin: '0 0 18px',
                }}
              >
                <div style={{ flex: 1, height: '2px', background: '#7a3a0a' }} />
                <LabrysSVG size={20} />
                <RosetteSVG size={36} id="b1" />
                <RosetteSVG size={48} id="b2" />
                <RosetteSVG size={36} id="b3" />
                <LabrysSVG size={20} />
                <div style={{ flex: 1, height: '2px', background: '#7a3a0a' }} />
              </div>
            </div>

            {/* ── MOUNTAIN SILHOUETTE ── */}
            <div style={{ margin: '0 0 -1px', lineHeight: 0 }}>
              <MountainSVG />
            </div>

            {/* ── BOTTOM DIAMOND BORDER ── */}
            <div className="termessos-bottom-pad">
              <DiamondBorder id="bottom" />
            </div>
          </div>
        </div>

        {/* Attribution line */}
        <p
          style={{
            textAlign: 'center',
            color: 'rgba(90,40,5,0.55)',
            fontSize: '0.85rem',
            fontStyle: 'italic',
            marginTop: '20px',
            fontFamily: 'var(--font-cormorant), Georgia, serif',
            letterSpacing: '0.05em',
          }}
        >
          Термессос · Пісідія · Анатолія
        </p>
      </div>
    </div>
    </>
  )
}
