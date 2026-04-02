import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Home, User, Briefcase, Mail, Layers, Wrench } from "lucide-react";

const allSections = [
  { label: "Home",     href: "#",          id: "hero",      icon: Home      },
  { label: "About",    href: "#about",     id: "about",     icon: User      },
  { label: "Skills",   href: "#skills",    id: "skills",    icon: Layers    },
  { label: "Services", href: "#services",  id: "services",  icon: Wrench    },
  { label: "Work",     href: "#portfolio", id: "portfolio", icon: Briefcase },
  { label: "Hire Me",  href: "#contact",   id: "contact",   icon: Mail      },
];

const mobileSections = [
  { label: "Home",    href: "#",          id: "hero",      icon: Home      },
  { label: "About",   href: "#about",     id: "about",     icon: User      },
  { label: "Skills",  href: "#skills",    id: "skills",    icon: Layers    },
  { label: "Work",    href: "#portfolio", id: "portfolio", icon: Briefcase },
  { label: "Hire Me", href: "#contact",   id: "contact",   icon: Mail      },
];

/* ─── desktop layout constants ─── */
const CIRCLE   = 62;
const BAR_H    = 72;
const ITEM_W_D = 96;
const PAD_X    = 18;

/* ─── mobile layout constants (smaller, icon-only) ─── */
const CIRCLE_M  = 46;
const BAR_H_M   = 54;
const ITEM_W_M  = 62;
const PAD_X_M   = 14;
const N_R_M     = 31;
const N_D_M     = 28;

/* ─── desktop notch constants ─── */
const N_R  = 39;
const N_D  = 38;
const N_SW = 26;

const PAGE_BG  = "#E8E4DC";

const scrollTo = (href: string) => {
  if (href === "#") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
};

/* corner radii */
const CT = 8;
const CB = 8;

/* Smooth cubic-bezier notch */
function makeClip(barW: number, barH: number, cx: number | null, nR = N_R, nD = N_D, nSW = N_SW) {
  if (cx === null) {
    return (
      `path('` +
      `M ${CT} 0 L ${barW-CT} 0 Q ${barW} 0 ${barW} ${CT} ` +
      `L ${barW} ${barH-CB} Q ${barW} ${barH} ${barW-CB} ${barH} ` +
      `L ${CB} ${barH} Q 0 ${barH} 0 ${barH-CB} ` +
      `L 0 ${CT} Q 0 0 ${CT} 0 Z')`
    );
  }
  const L = cx - nR - nSW;
  const R = cx + nR + nSW;
  return (
    `path('` +
    `M ${CT} 0 L ${L} 0 ` +
    `C ${cx-nR} 0 ${cx-nR} ${nD} ${cx} ${nD} ` +
    `C ${cx+nR} ${nD} ${cx+nR} 0 ${R} 0 ` +
    `L ${barW-CT} 0 Q ${barW} 0 ${barW} ${CT} ` +
    `L ${barW} ${barH-CB} Q ${barW} ${barH} ${barW-CB} ${barH} ` +
    `L ${CB} ${barH} Q 0 ${barH} 0 ${barH-CB} ` +
    `L 0 ${CT} Q 0 0 ${CT} 0 Z')`
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   PillNav
───────────────────────────────────────────────────────────────────────── */
const PillNav = ({
  items,
  active,
  onSelect,
  itemW,
  mobile = false,
}: {
  items   : typeof allSections;
  active  : string;
  onSelect: (id: string, href: string) => void;
  itemW   : number;
  mobile? : boolean;
}) => {
  const padX      = mobile ? PAD_X_M : PAD_X;
  const barH      = mobile ? BAR_H_M : BAR_H;
  const circle    = mobile ? CIRCLE_M : CIRCLE;
  const nR        = mobile ? N_R_M : N_R;
  const nD        = mobile ? N_D_M : N_D;
  const nSW       = mobile ? 20 : N_SW;

  const barW      = items.length * itemW + padX * 2;
  const activeIdx = items.findIndex((i) => i.id === active);
  const cx        = activeIdx >= 0 ? padX + (activeIdx + 0.5) * itemW : null;
  const clip      = makeClip(barW, barH, cx, nR, nD, nSW);
  const wrapH     = circle / 2 + barH;

  return (
    <div style={{ position: "relative", width: barW, height: wrapH }}>

      {/* ── BUBBLE ── */}
      <AnimatePresence>
        {cx !== null && (
          <motion.div
            key={`bubble-${active}`}
            initial={{ y: 16, scale: 0.6, opacity: 0 }}
            animate={{ y: 0,  scale: 1,   opacity: 1 }}
            exit={{   y: 16, scale: 0.6, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 26 }}
            style={{
              position      : "absolute",
              top           : 0,
              left          : cx - circle / 2,
              width         : circle,
              height        : circle,
              borderRadius  : "50%",
              background    : "#1f1f1d",
              display       : "flex",
              alignItems    : "center",
              justifyContent: "center",
              boxShadow     : "0 6px 24px rgba(0,0,0,0.38)",
              zIndex        : 10,
              pointerEvents : "none",
            }}
          >
            {(() => {
              const Icon = items[activeIdx]?.icon;
              return Icon ? <Icon size={mobile ? 18 : 22} color="#fff" strokeWidth={2.2} /> : null;
            })()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── BAR ── */}
      <div
        style={{
          position    : "absolute",
          top         : circle / 2,
          left        : 0,
          width       : barW,
          height      : barH,
          background  : "#1f1f1d",
          clipPath    : clip,
          display     : "flex",
          paddingLeft : padX,
          paddingRight: padX,
          zIndex      : 4,
          filter      : "drop-shadow(0 8px 32px rgba(0,0,0,0.18)) drop-shadow(0 2px 8px rgba(0,0,0,0.1))",
        }}
      >
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id, item.href)}
              style={{
                width         : itemW,
                flexShrink    : 0,
                display       : "flex",
                flexDirection : "column",
                alignItems    : "center",
                justifyContent: mobile ? "center" : "flex-end",
                gap           : mobile ? 0 : 4,
                padding       : mobile ? "0 4px" : "8px 6px 18px",
                background    : "none",
                border        : "none",
                cursor        : "pointer",
              }}
            >
              {/* icon — hidden when active (bubble shows it) */}
              {isActive
                ? <div style={{ height: mobile ? 18 : 20 }} />
                : <item.icon size={mobile ? 18 : 20} color="rgba(255,255,255,0.55)" strokeWidth={1.8} />
              }
              {/* text label — desktop only */}
              {!mobile && (
                <span style={{
                  fontSize     : 11.5,
                  fontWeight   : isActive ? 700 : 400,
                  fontFamily   : "'Instrument Serif', serif",
                  color        : isActive ? "#ffffff" : "rgba(255,255,255,0.55)",
                  letterSpacing: "0.02em",
                  lineHeight   : 1,
                  whiteSpace   : "nowrap",
                }}>
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────────────────
   FloatingButtons
───────────────────────────────────────────────────────────────────────── */
const FloatingButtons = () => {
  const [active,        setActive]        = useState("hero");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showNav,       setShowNav]       = useState(false);
  const [isMobile,      setIsMobile]      = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowScrollTop(y > 400);
      setShowNav(y > 120);
      for (let i = allSections.length - 1; i >= 0; i--) {
        const { id } = allSections[i];
        const el  = id === "hero" ? null : document.getElementById(id);
        const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
        if (y >= top - 180) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = isMobile ? mobileSections : allSections;
  const itemW    = isMobile ? ITEM_W_M : ITEM_W_D;

  /* map sections not present in mobile nav to the nearest one */
  const mobileActiveMap: Record<string, string> = {
    services: "skills",
  };
  const displayActive = isMobile ? (mobileActiveMap[active] || active) : active;

  return (
    <>
      {/* ── PILL NAV ── */}
      <AnimatePresence>
        {showNav && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0,   opacity: 1 }}
            exit={{   y: 100, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position      : "fixed",
              bottom        : 20,
              left          : 0,
              right         : 0,
              display       : "flex",
              justifyContent: "center",
              alignItems    : "flex-end",
              zIndex        : 49,
              pointerEvents : "none",
              overflow      : "visible",
              /* side breathing room on mobile */
              paddingLeft   : isMobile ? 16 : 0,
              paddingRight  : isMobile ? 16 : 0,
            }}
          >
            <div style={{ pointerEvents: "auto" }}>
              <PillNav
                items={navItems}
                active={displayActive}
                onSelect={(id, href) => { setActive(id); scrollTo(href); }}
                itemW={itemW}
                mobile={isMobile}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── BACK TO TOP ── */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0,  opacity: 1 }}
            exit={{   y: 20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.05, boxShadow: "0 6px 28px rgba(0,0,0,0.38)" }}
            whileTap={{   scale: 0.96 }}
            style={{
              position       : "fixed",
              bottom         : isMobile ? 105 : 28,
              right          : isMobile ? 16  : 28,
              zIndex         : 50,
              display        : "flex",
              alignItems     : "center",
              justifyContent : "center",
              gap            : 8,
              backgroundColor: "#1f1f1d",
              color          : "#ffffff",
              fontSize       : 13,
              fontWeight     : 500,
              fontFamily     : "'Inter', sans-serif",
              padding        : isMobile ? "0" : "10px 18px 10px 12px",
              width          : isMobile ? 48  : "auto",
              height         : isMobile ? 48  : "auto",
              borderRadius   : isMobile ? 13  : 50,
              border         : "none",
              cursor         : "pointer",
              boxShadow      : "0 4px 20px rgba(0,0,0,0.28)",
              letterSpacing  : "0.01em",
              whiteSpace     : "nowrap",
            }}
            aria-label="Back to top"
          >
            {isMobile ? (
              <ArrowUp size={18} strokeWidth={2.4} color="#fff" />
            ) : (
              <>
                <span style={{
                  display        : "flex",
                  alignItems     : "center",
                  justifyContent : "center",
                  width          : 26,
                  height         : 26,
                  borderRadius   : "50%",
                  background     : "rgba(255,255,255,0.15)",
                }}>
                  <ArrowUp size={14} strokeWidth={2.4} color="#fff" />
                </span>
                Back to Top
              </>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingButtons;
