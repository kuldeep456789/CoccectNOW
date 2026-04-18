import styled from "styled-components";
import { Link } from "react-router-dom";

export const Header = styled.div<{ theme: string | null }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: ${(p) => (p.theme === "dark" ? "#1C202C" : "#ffffff")};
  border-bottom: 1px solid ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.06)")};
  z-index: 10;
`;

export const Wrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const UserInfoCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const Name = styled.span<{ theme: string | null }>`
  font-size: 1.05rem;
  font-weight: 700;
  color: ${(p) => (p.theme === "dark" ? "#f0f4ff" : "#1a1a1a")};
`;

export const StatusPill = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #10b981;
  letter-spacing: 0.5px;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    background: #10b981;
    border-radius: 50%;
    display: inline-block;
  }
`;

const IconButton = `
  background: none;
  border: none;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.1rem;
  transition: all 0.2s ease;
`;

export const ActionButton = styled.button<{ theme: string | null }>`
  ${IconButton}
  color: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.6)" : "#555")};
  background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.03)" : "transparent")};

  &:hover {
    color: ${(p) => (p.theme === "dark" ? "#fff" : "#000")};
    background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)")};
  }
`;

export const HomeLink = styled(Link)<{ theme: string | null }>`
  ${IconButton}
  color: ${(p) => (p.theme === "dark" ? "#aaa" : "#555")};
  display: none;
  text-decoration: none;
  @media (max-width: 768px) { display: flex; }
`;
