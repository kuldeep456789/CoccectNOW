import { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";
import { FiX, FiCheck, FiMoon, FiSun, FiType } from "react-icons/fi";

// ── Types ───────────────────────────────────────────────────────────

export interface AppThemeConfig {
  mode: "dark" | "light";
  accent: string;
  font: string;
}

// ── Google Fonts to offer ────────────────────────────────────────────

const FONTS = [
  { name: "Inter", url: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" },
  { name: "Outfit", url: "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" },
  { name: "Geist", url: "https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800&display=swap" },
  { name: "DM Sans", url: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap" },
  { name: "Plus Jakarta Sans", url: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" },
  { name: "Sora", url: "https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&display=swap" },
  { name: "Space Grotesk", url: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" },
  { name: "Nunito", url: "https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;500;600;700;800&display=swap" },
];

// ── Accent color presets ─────────────────────────────────────────────

const ACCENTS = [
  { label: "Ocean Blue", value: "#005ab4", glow: "rgba(0,90,180,0.4)" },
  { label: "Violet", value: "#7c3aed", glow: "rgba(124,58,237,0.4)" },
  { label: "Emerald", value: "#059669", glow: "rgba(5,150,105,0.4)" },
  { label: "Rose", value: "#e11d48", glow: "rgba(225,29,72,0.4)" },
  { label: "Amber", value: "#d97706", glow: "rgba(217,119,6,0.4)" },
  { label: "Cyan", value: "#0891b2", glow: "rgba(8,145,178,0.4)" },
  { label: "Pink", value: "#db2777", glow: "rgba(219,39,119,0.4)" },
  { label: "Slate", value: "#475569", glow: "rgba(71,85,105,0.4)" },
];

// ── Animations ───────────────────────────────────────────────────────

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(20px) scale(0.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
`;

const fadeBack = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

// ── Styled Components ────────────────────────────────────────────────

const Backdrop = styled.div<{ theme: string }>`
  position: fixed;
  inset: 0;
  background: ${p => p.theme === "dark" ? "rgba(0,0,0,0.7)" : "rgba(0,0,0,0.4)"};
  backdrop-filter: blur(6px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: ${fadeBack} 0.2s ease;
`;

const Modal = styled.div<{ theme: string }>`
  background: ${p => p.theme === "dark" ? "#0f1626" : "#ffffff"};
  border: 1px solid ${p => p.theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.1)"};
  border-radius: 24px;
  width: 100%;
  max-width: 560px;
  max-height: 85vh;
  overflow-y: auto;
  padding: 2rem;
  box-shadow: 0 25px 60px rgba(0,0,0,0.4);
  animation: ${slideUp} 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
`;

const ModalTitle = styled.h2<{ theme: string }>`
  font-size: 1.4rem;
  font-weight: 700;
  color: ${p => p.theme === "dark" ? "#f0f4ff" : "#1a1a2e"};
  letter-spacing: -0.4px;
`;

const CloseBtn = styled.button<{ theme: string }>`
  background: ${p => p.theme === "dark" ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.05)"};
  border: none;
  border-radius: 50%;
  width: 38px; height: 38px;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  color: ${p => p.theme === "dark" ? "#aaa" : "#555"};
  transition: all 0.2s;
  &:hover { background: ${p => p.theme === "dark" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.1)"}; }
`;

const Section = styled.div`
  margin-bottom: 2rem;
`;

const SectionLabel = styled.div<{ theme: string }>`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: ${p => p.theme === "dark" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)"};
  margin-bottom: 1rem;
`;

// Mode toggle
const ModeRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
`;

const ModeCard = styled.button<{ theme: string; $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  border-radius: 14px;
  border: 2px solid ${p => p.$active ? "var(--accent, #005ab4)" : (p.theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.1)")};
  background: ${p => p.$active
    ? (p.theme === "dark" ? "rgba(100,180,255,0.08)" : "rgba(0,90,180,0.06)")
    : (p.theme === "dark" ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)")
  };
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  color: ${p => p.theme === "dark" ? "#e0e0e0" : "#222"};
  transition: all 0.2s;
  &:hover { border-color: var(--accent, #005ab4); }
`;

// Accent swatch grid
const SwatchGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
`;

const Swatch = styled.button<{ color: string; $active: boolean; glow: string }>`
  width: 100%;
  aspect-ratio: 1;
  border-radius: 14px;
  border: 3px solid ${p => p.$active ? "white" : "transparent"};
  background: ${p => p.color};
  cursor: pointer;
  box-shadow: ${p => p.$active ? `0 0 0 3px ${p.color}, 0 4px 16px ${p.glow}` : `0 2px 8px ${p.glow}`};
  transition: all 0.2s;
  display: flex; align-items: center; justify-content: center;
  position: relative;
  &:hover { transform: scale(1.08); box-shadow: 0 4px 20px ${p => p.glow}; }
`;

const SwatchLabel = styled.div<{ theme: string }>`
  font-size: 0.72rem;
  text-align: center;
  margin-top: 5px;
  color: ${p => p.theme === "dark" ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)"};
`;

const SwatchItem = styled.div``;

// Font list
const FontList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 240px;
  overflow-y: auto;
  padding-right: 4px;
  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-thumb { background: rgba(128,128,128,0.3); border-radius: 2px; }
`;

const FontItem = styled.button<{ theme: string; $active: boolean; fontName: string }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid ${p => p.$active ? "var(--accent, #005ab4)" : (p.theme === "dark" ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)")};
  background: ${p => p.$active
    ? (p.theme === "dark" ? "rgba(100,180,255,0.08)" : "rgba(0,90,180,0.05)")
    : "transparent"
  };
  cursor: pointer;
  text-align: left;
  font-family: '${p => p.fontName}', sans-serif;
  color: ${p => p.theme === "dark" ? "#d0d8f0" : "#222"};
  transition: all 0.2s;
  &:hover { border-color: var(--accent, #005ab4); background: ${p => p.theme === "dark" ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)"}; }
`;

const FontPreview = styled.span`
  font-size: 0.8rem;
  opacity: 0.45;
  font-style: italic;
`;

const ApplyButton = styled.button<{ accent: string }>`
  width: 100%;
  padding: 14px;
  border-radius: 14px;
  border: none;
  background: ${p => p.accent};
  color: white;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.25s;
  box-shadow: 0 4px 16px ${p => p.accent}66;
  margin-top: 0.5rem;
  &:hover { filter: brightness(1.12); transform: translateY(-2px); }
  &:active { transform: translateY(0); }
`;

// ── Load a Google Font link tag ───────────────────────────────────────

function loadGoogleFont(url: string) {
  const id = "gf-" + btoa(url).slice(0, 12);
  if (!document.getElementById(id)) {
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = url;
    document.head.appendChild(link);
  }
}

// ── Component ─────────────────────────────────────────────────────────

interface ThemePickerProps {
  onClose: () => void;
  currentMode: "dark" | "light";
  currentAccent: string;
  currentFont: string;
  onApply: (config: AppThemeConfig) => void;
}

export function ThemePicker({ onClose, currentMode, currentAccent, currentFont, onApply }: ThemePickerProps) {
  const [mode, setMode] = useState<"dark" | "light">(currentMode);
  const [accent, setAccent] = useState(currentAccent);
  const [font, setFont] = useState(currentFont);

  // Pre-load all fonts when modal opens
  useEffect(() => {
    FONTS.forEach(f => loadGoogleFont(f.url));
  }, []);

  const handleApply = () => {
    onApply({ mode, accent, font });
    onClose();
  };

  return (
    <Backdrop theme={mode} onClick={onClose}>
      <Modal theme={mode} onClick={e => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle theme={mode}>🎨 App Theme</ModalTitle>
          <CloseBtn theme={mode} onClick={onClose}><FiX size={18} /></CloseBtn>
        </ModalHeader>

        {/* Mode */}
        <Section>
          <SectionLabel theme={mode}><FiSun size={13} /> Appearance</SectionLabel>
          <ModeRow>
            <ModeCard theme={mode} $active={mode === "light"} onClick={() => setMode("light")}>
              <FiSun size={18} style={{ color: "#f59e0b" }} /> Light
            </ModeCard>
            <ModeCard theme={mode} $active={mode === "dark"} onClick={() => setMode("dark")}>
              <FiMoon size={18} style={{ color: "#818cf8" }} /> Dark
            </ModeCard>
          </ModeRow>
        </Section>

        {/* Accent */}
        <Section>
          <SectionLabel theme={mode}>🎨 Accent Color</SectionLabel>
          <SwatchGrid>
            {ACCENTS.map(a => (
              <SwatchItem key={a.value}>
                <Swatch
                  color={a.value}
                  glow={a.glow}
                  $active={accent === a.value}
                  onClick={() => setAccent(a.value)}
                >
                  {accent === a.value && <FiCheck color="white" size={18} strokeWidth={3} />}
                </Swatch>
                <SwatchLabel theme={mode}>{a.label}</SwatchLabel>
              </SwatchItem>
            ))}
          </SwatchGrid>
        </Section>

        {/* Font */}
        <Section>
          <SectionLabel theme={mode}><FiType size={13} /> Font (Google Fonts)</SectionLabel>
          <FontList>
            {FONTS.map(f => (
              <FontItem
                key={f.name}
                theme={mode}
                $active={font === f.name}
                fontName={f.name}
                onClick={() => setFont(f.name)}
              >
                <span style={{ fontFamily: `'${f.name}', sans-serif` }}>{f.name}</span>
                <FontPreview style={{ fontFamily: `'${f.name}', sans-serif` }}>Aa Bb Cc</FontPreview>
              </FontItem>
            ))}
          </FontList>
        </Section>

        <ApplyButton accent={accent} onClick={handleApply}>
          Apply Theme
        </ApplyButton>
      </Modal>
    </Backdrop>
  );
}
