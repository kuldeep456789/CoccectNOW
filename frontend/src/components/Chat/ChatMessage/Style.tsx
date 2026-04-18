import styled from "styled-components";

export const MessageWrapper = styled.div<{ $isRight: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: ${(p) => (p.$isRight ? "flex-end" : "flex-start")};
  margin-bottom: 1.5rem;
  position: relative;
`;

export const RightBubble = styled.div<{ theme: string | null }>`
  max-width: 65%;
  padding: 0.8rem 1.2rem;
  border-radius: 16px 16px 4px 16px;
  background: ${(p) => (p.theme === "dark" ? "#B0C4DF" : "#005ab4")};
  color: ${(p) => (p.theme === "dark" ? "#1a1a1a" : "white")};
  font-size: 0.95rem;
  line-height: 1.5;
  word-wrap: break-word;
  position: relative;
`;

export const LeftBubble = styled.div<{ theme: string | null }>`
  max-width: 65%;
  padding: 0.8rem 1.2rem;
  border-radius: 16px 16px 16px 4px;
  background: ${(p) => (p.theme === "dark" ? "#2C313C" : "#f0f2f5")};
  color: ${(p) => (p.theme === "dark" ? "#f0f4ff" : "#1a1a1a")};
  font-size: 0.95rem;
  line-height: 1.5;
  word-wrap: break-word;
  position: relative;
`;

export const MessageTime = styled.span<{ theme: string | null }>`
  font-size: 0.7rem;
  color: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)")};
  margin-top: 6px;
`;

export const MessageActions = styled.div`
  position: absolute;
  top: -12px;
  right: -10px;
  display: none;
  gap: 4px;

  ${RightBubble}:hover &,
  ${LeftBubble}:hover & {
    display: flex;
  }
`;

export const ActionBtn = styled.button<{ theme: string | null }>`
  background: ${(p) => (p.theme === "dark" ? "#1a1a2e" : "#fff")};
  border: 1px solid ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)")};
  border-radius: 8px;
  padding: 4px 6px;
  font-size: 0.8rem;
  cursor: pointer;
  color: ${(p) => (p.theme === "dark" ? "#aaa" : "#555")};
  &:hover { 
    background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)")}; 
  }
`;

export const MessageImage = styled.img`
  max-width: 100%;
  border-radius: 12px;
  cursor: pointer;
`;

export const DeletedMessage = styled.span`
  font-style: italic;
  opacity: 0.5;
`;

export const ReactionsRow = styled.div`
  display: flex;
  gap: 4px;
  margin-top: 6px;
  flex-wrap: wrap;
`;

export const ReactionBadge = styled.span<{ theme: string | null }>`
  font-size: 0.8rem;
  background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0, 0, 0, 0.06)")};
  color: ${(p) => (p.theme === "dark" ? "#e0e0e0" : "#1a1a1a")};
  border-radius: 12px;
  padding: 2px 8px;
`;
