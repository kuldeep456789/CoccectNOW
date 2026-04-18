import styled from "styled-components";

export const Container = styled.div<{ theme: string | null }>`
  display: flex;
  align-items: flex-end;
  gap: 12px;
  padding: 1rem 2rem;
  background: transparent;
  width: 100%;
`;

export const Form = styled.form`
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)")};
  border-radius: 24px;
  padding: 4px 6px;
  border: 1px solid ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)")};
`;

const IconBtn = `
  background: none;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.2s ease;
`;

export const AttachButton = styled.button<{ theme: string | null }>`
  ${IconBtn}
  color: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.6)" : "#666")};
  &:hover {
    color: ${(p) => (p.theme === "dark" ? "#fff" : "#000")};
    background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.04)")};
  }
`;

export const InputWrapper = styled.div`
  flex: 1;
`;

export const Input = styled.input<{ theme: string | null }>`
  width: 100%;
  padding: 0.5rem 0.5rem;
  border: none;
  background: transparent;
  color: ${(p) => (p.theme === "dark" ? "#f0f4ff" : "#333")};
  font-size: 0.95rem;
  &:focus { outline: none; }
  &::placeholder { color: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.4)")}; }
`;

export const EmojiButton = styled.button<{ theme: string | null }>`
  ${IconBtn}
  color: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.6)" : "#666")};
  &:hover {
    color: ${(p) => (p.theme === "dark" ? "#fff" : "#000")};
  }
`;

export const SendButton = styled.button<{ theme: string | null }>`
  ${IconBtn}
  background: #005ab4;
  color: white;
  &:disabled { opacity: 0.5; cursor: not-allowed; }
  &:hover:not(:disabled) { background: #006adc; transform: scale(1.05); }
`;

export const EmojiPicker = styled.div`
  position: absolute;
  bottom: 80px;
  right: 2rem;
  z-index: 50;
  box-shadow: 0 10px 40px rgba(0,0,0,0.5);
  border-radius: 12px;
`;

export const DragFile = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 90, 180, 0.1);
  border: 2px dashed #005ab4;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20;
`;

export const Title = styled.p<{ theme: string | null }>`
  color: #005ab4;
  font-weight: 600;
  font-size: 1.1rem;
`;

export const ReplyContainer = styled.div<{ theme: string | null }>`
  position: absolute;
  bottom: 100%;
  left: 2rem;
  right: 2rem;
  transform: translateY(-8px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.8rem 1.2rem;
  border-radius: 12px;
  border: 1px solid ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)")};
  background: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)")};
  backdrop-filter: blur(10px);
`;

export const ReplyTitle = styled.div<{ theme: string | null }>`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  color: ${(p) => (p.theme === "dark" ? "#8eb7ff" : "#005ab4")};
`;

export const ReplyText = styled.p<{ theme: string | null }>`
  font-size: 0.85rem;
  color: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.6)" : "#777")};
  margin-top: 4px;
`;

export const CloseButton = styled.button<{ theme: string | null }>`
  background: none;
  border: none;
  color: ${(p) => (p.theme === "dark" ? "rgba(255,255,255,0.6)" : "#666")};
  cursor: pointer;
  padding: 6px;
  border-radius: 50%;
  &:hover {
    background: rgba(255,255,255,0.1);
  }
`;
