import styled from "styled-components";
import { Link } from "react-router-dom";

export const ConvItem = styled(Link)<{ theme: string | null; $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0.8rem 1rem;
  border-radius: 12px;
  margin: 0.25rem 0.5rem;
  text-decoration: none;
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease;

  background: ${(p) => (p.$active ? (p.theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)") : "transparent")};

  &:hover {
    background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.02)")};
    .delete-btn {
      opacity: 1;
    }
  }

  &::before {
    content: '';
    position: absolute;
    left: -0.5rem;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 60%;
    background: ${(p) => (p.$active ? "#10b981" : "transparent")};
    border-radius: 0 4px 4px 0;
    transition: all 0.2s ease;
  }
`;

export const ConvInfo = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ConvName = styled.span<{ theme: string | null }>`
  font-size: 0.9rem;
  font-weight: 600;
  color: ${(p) => (p.theme === "dark" ? "#f0f4ff" : "#1a1a1a")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const StatusPill = styled.span<{ theme: string | null; $active: boolean }>`
  font-size: 0.6rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #10b981;
  display: ${(p) => (p.$active ? 'inline-block' : 'none')};
`;

export const ConvTime = styled.span<{ theme: string | null; $active: boolean }>`
  font-size: 0.7rem;
  color: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)")};
  display: ${(p) => (p.$active ? 'none' : 'inline-block')};
`;

export const ConvLastMessage = styled.span<{ theme: string | null }>`
  font-size: 0.8rem;
  color: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.6)")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const DeleteButton = styled.button<{ theme: string | null }>`
  background: none;
  border: none;
  color: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.3)")};
  padding: 6px;
  border-radius: 8px;
  cursor: pointer;
  opacity: 0;
  transition: all 0.2s ease;
  flex-shrink: 0;
  
  &:hover {
    color: #ef4444;
    background: ${(p) => (p.theme === "dark" ? "rgba(239, 68, 68, 0.1)" : "rgba(239, 68, 68, 0.1)")};
  }
`;
