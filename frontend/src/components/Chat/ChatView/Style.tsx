import styled from "styled-components";

export const StylesChatView = styled.div<{ theme: string | null }>`
  flex: 1;
  overflow-y: auto;
  padding: 1rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 4px;
  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 4px; }
`;

export const Grow = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Text = styled.p<{ theme: string | null }>`
  color: ${(p) => (p.theme === "dark" ? "#666" : "#999")};
  font-size: 0.9rem;
  text-align: center;
`;
