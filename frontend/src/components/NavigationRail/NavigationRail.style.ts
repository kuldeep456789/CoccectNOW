import styled from "styled-components";

export const RailContainer = styled.nav<{ theme: string | null }>`
  width: 72px;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.5rem 0;
  background-color: ${(p) => (p.theme === "dark" ? "#13161F" : "#ffffff")};
  border-right: 1px solid ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.06)")};
  z-index: 20;
  transition: all 0.3s ease;
`;

export const LogoMark = styled.div<{ theme: string | null }>`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.25rem;
  color: var(--accent);
  background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)")};
  margin-bottom: 2rem;
`;

export const NavItems = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  flex: 1;
`;

export const NavItem = styled.button<{ theme: string | null; $active?: boolean }>`
  background: ${(p) => (p.$active ? (p.theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)") : "transparent")};
  color: ${(p) => (p.$active ? (p.theme === "dark" ? "#ffffff" : "#000000") : p.theme === "dark" ? "#6B7280" : "#6B7280")};
  border: none;
  border-radius: 12px;
  width: 48px;
  height: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    color: ${(p) => (p.theme === "dark" ? "#ffffff" : "#000000")};
  }

  /* Little active marker line on the left side, if $active is true */
  &::before {
    content: '';
    position: absolute;
    left: -12px;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 20px;
    background: ${(p) => (p.$active ? "var(--accent)" : "transparent")};
    border-radius: 0 4px 4px 0;
    transition: all 0.2s ease;
  }
`;

export const NavLabel = styled.span`
  font-size: 0.6rem;
  font-weight: 600;
`;

export const SpacedFooter = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  margin-top: auto;
`;

export const ActionButton = styled.button<{ theme: string | null }>`
  background: none;
  border: none;
  color: ${(p) => (p.theme === "dark" ? "#6B7280" : "#6B7280")};
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: ${(p) => (p.theme === "dark" ? "#ffffff" : "#000000")};
    background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)")};
  }
`;

/* ── Profile Menu Popup ── */
export const ProfileMenu = styled.div<{ theme: string | null }>`
  position: absolute;
  bottom: 70px;
  left: 80px;
  background: ${(p) => (p.theme === "dark" ? "#191D26" : "#ffffff")};
  border: 1px solid ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)")};
  border-radius: 12px;
  padding: 0.5rem;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
  z-index: 100;
  min-width: 180px;
`;

const MenuButton = `
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  text-align: left;
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s ease;
`;

export const ShowProfileButton = styled.button<{ theme: string | null }>`
  ${MenuButton}
  background: none;
  color: ${(p) => (p.theme === "dark" ? "#e0e0e0" : "#333")};
  &:hover { background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)")}; }
`;

export const ThemeMenuButton = styled.button<{ theme: string | null }>`
  ${MenuButton}
  background: none;
  color: ${(p) => (p.theme === "dark" ? "#e0e0e0" : "#333")};
  &:hover { background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)")}; }
`;

export const SignOutButton = styled.button<{ theme: string | null }>`
  ${MenuButton}
  background: none;
  color: #ef4444;
  &:hover { background: rgba(239, 68, 68, 0.08); }
`;
