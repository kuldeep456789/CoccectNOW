import styled from "styled-components";

export const HomeWrapper = styled.div<{ theme: string | null }>`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  flex-direction: column;
  gap: 1rem;
`;

export const Text = styled.p<{ theme: string | null }>`
  color: ${(p) => (p.theme === "dark" ? "#555" : "#aaa")};
  font-size: 1.1rem;
  font-weight: 500;
`;
