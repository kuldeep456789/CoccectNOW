import styled from "styled-components";

export const ProfileOverlay = styled.div<{ theme: string | null }>`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const ProfilePanel = styled.div<{ theme: string | null }>`
  background: ${(p) => (p.theme === "dark" ? "#111" : "#fff")};
  border-radius: 20px;
  padding: 2rem;
  width: 380px;
  max-width: 90vw;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
`;

export const ProfileHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`;

export const ProfileTitle = styled.h3<{ theme: string | null }>`
  font-size: 1.2rem;
  font-weight: 700;
  color: ${(p) => (p.theme === "dark" ? "#fff" : "#1a1a1a")};
`;

export const CloseBtn = styled.button<{ theme: string | null }>`
  background: none;
  border: none;
  color: ${(p) => (p.theme === "dark" ? "#aaa" : "#555")};
  font-size: 1.2rem;
  cursor: pointer;
`;

export const AvatarCenter = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 1.5rem;
`;

export const FieldLabel = styled.label<{ theme: string | null }>`
  font-size: 0.75rem;
  font-weight: 600;
  color: ${(p) => (p.theme === "dark" ? "#888" : "#666")};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  display: block;
  margin-bottom: 0.4rem;
`;

export const FieldInput = styled.input<{ theme: string | null }>`
  width: 100%;
  padding: 0.7rem 1rem;
  border-radius: 10px;
  border: 1px solid ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)")};
  background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.02)")};
  color: ${(p) => (p.theme === "dark" ? "#e0e0e0" : "#333")};
  font-size: 0.9rem;
  margin-bottom: 1rem;
  &:focus {
    outline: none;
    border-color: #005ab4;
  }
`;

export const SaveButton = styled.button`
  width: 100%;
  padding: 0.75rem;
  border-radius: 10px;
  border: none;
  background: #005ab4;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  &:hover { background: #004a96; }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`;
