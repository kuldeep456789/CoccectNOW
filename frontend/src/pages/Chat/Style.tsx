import styled from "styled-components";

export const Wrapper = styled.div<{ theme: string | null }>`
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
`;

export const ChatWrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
`;

export const Text = styled.p<{ theme: string | null }>`
  color: ${(p) => (p.theme === "dark" ? "#555" : "#aaa")};
  font-size: 1.1rem;
  text-align: center;
  padding: 2rem;
`;
