import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const floatUp = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
`;

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

export const SplitLayout = styled.div`
  display: flex;
  min-height: 100vh;
  width: 100%;
  background: var(--background);
`;

export const LeftPane = styled.div`
  flex: 1;
  display: none;
  background: linear-gradient(160deg, #020818 0%, #041530 40%, #061d3f 70%, #020c28 100%);
  position: relative;
  overflow: hidden;

  @media screen and (min-width: 1024px) {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 4rem;
  }

  .feature-pills {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-bottom: 2.5rem;
    position: relative;
    z-index: 2;
  }

  .pill {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    width: fit-content;
    padding: 0.5rem 1.1rem;
    border-radius: 50px;
    border: 1px solid rgba(100, 180, 255, 0.25);
    background: rgba(10, 30, 70, 0.55);
    backdrop-filter: blur(12px);
    color: rgba(180, 215, 255, 0.92);
    font-size: 0.85rem;
    font-weight: 500;
    letter-spacing: 0.3px;
    animation: ${floatUp} 3s ease-in-out infinite;
    box-shadow: 0 0 12px rgba(0, 120, 255, 0.15), inset 0 1px 0 rgba(255,255,255,0.07);
    transition: all 0.3s ease;

    &:nth-child(2) { animation-delay: -1s; }
    &:nth-child(3) { animation-delay: -2s; }

    svg { color: #60b4ff; font-size: 0.9rem; }

    &:hover {
      background: rgba(20, 60, 130, 0.7);
      border-color: rgba(100, 180, 255, 0.5);
      box-shadow: 0 0 20px rgba(0, 120, 255, 0.25);
    }
  }

  .branding {
    animation: ${fadeIn} 1.2s ease-out;
    max-width: 540px;
    position: relative;
    z-index: 2;
  }

  h1 {
    font-size: 3.4rem;
    font-weight: 800;
    color: #fff;
    margin-bottom: 1rem;
    letter-spacing: -1.5px;
    background: linear-gradient(90deg, #ffffff 0%, #8eb7ff 50%, #ffffff 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: ${shimmer} 4s linear infinite;
  }

  p {
    font-size: 1.05rem;
    color: rgba(180, 215, 255, 0.75);
    line-height: 1.7;
    font-weight: 300;
  }
`;

export const RightPane = styled.div`
  flex: 1.2;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  position: relative;
  background: radial-gradient(circle at top right, rgba(0, 90, 180, 0.05), transparent),
              radial-gradient(circle at bottom left, rgba(142, 183, 255, 0.05), transparent);
`;

export const FormWrapper = styled.div`
  width: 100%;
  max-width: 440px;
  animation: ${fadeIn} 0.5s ease-out forwards;
`;

export const Header = styled.div`
  margin-bottom: 2.5rem;

  h2 {
    font-size: 2.2rem;
    font-weight: 700;
    color: var(--foreground);
    margin-bottom: 0.5rem;
    letter-spacing: -0.5px;
  }

  p {
    font-size: 1rem;
    color: var(--muted-foreground);
    opacity: 0.8;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  .forgot-password {
    display: flex;
    justify-content: flex-end;
    margin-top: -0.5rem;
    span {
      font-size: 0.85rem;
      color: #005ab4;
      cursor: pointer;
      font-weight: 500;
      transition: opacity 0.2s;
      &:hover { opacity: 0.8; text-decoration: underline; }
    }
  }
`;

export const InputGroup = styled.div`
  position: relative;
  display: flex;
  align-items: center;

  .icon {
    position: absolute;
    left: 16px;
    color: var(--muted-foreground);
    font-size: 1.2rem;
    opacity: 0.7;
    pointer-events: none;
    transition: color 0.2s ease;
  }

  &:focus-within .icon {
    color: #005ab4;
    opacity: 1;
  }
`;

export const InputField = styled.input`
  width: 100%;
  padding: 14px 16px 14px 44px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--muted);
  color: var(--foreground);
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #005ab4;
    background: var(--background);
    box-shadow: 0 0 0 4px rgba(0, 90, 180, 0.1);
  }

  &::placeholder {
    color: var(--muted-foreground);
    opacity: 0.6;
  }
`;

export const Button = styled.button`
  width: 100%;
  padding: 14px;
  border-radius: 12px;
  border: none;
  background: #005ab4;
  color: white;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 12px rgba(0, 90, 180, 0.25);
  margin-top: 0.5rem;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 90, 180, 0.35);
    filter: brightness(1.1);
  }

  &:active:not(:disabled) { transform: translateY(0); }
  &:disabled { opacity: 0.7; cursor: not-allowed; }
`;

export const Divider = styled.div`
  display: flex;
  align-items: center;
  text-align: center;
  margin: 2rem 0;

  &::before, &::after {
    content: '';
    flex: 1;
    border-bottom: 1px solid var(--border);
  }

  span {
    padding: 0 1rem;
    color: var(--muted-foreground);
    font-size: 0.85rem;
    font-weight: 500;
    text-transform: lowercase;
  }
`;

export const SocialLoginContainer = styled.div`
  display: flex;
  gap: 1rem;
`;

export const SocialButton = styled.button`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--background);
  color: var(--foreground);
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: var(--muted);
    border-color: #005ab4;
  }
`;

export const ToggleText = styled.p`
  margin-top: 2.5rem;
  text-align: center;
  font-size: 0.95rem;
  color: var(--muted-foreground);

  span {
    color: #005ab4;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s;
    &:hover { opacity: 0.8; text-decoration: underline; }
  }
`;
