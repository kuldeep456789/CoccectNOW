import styled from "styled-components";

export const VideoGrid = styled.div`
  display: grid;
  gap: 12px;
  flex: 1;
  position: relative;
`;

export const VideoWrapper = styled.div`
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: #000;
`;

export const Video = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scaleX(-1);
`;

export const Label = styled.div`
  position: absolute;
  bottom: 10px;
  left: 10px;
  background: rgba(0, 0, 0, 0.6);
  padding: 4px 10px;
  border-radius: 8px;
  color: white;
  font-size: 0.75rem;
  font-weight: 500;
`;

export const GestureOverlay = styled.div`
  position: absolute;
  top: 10px;
  left: 10px;
  background: rgba(100, 108, 255, 0.8);
  padding: 6px 14px;
  border-radius: 10px;
  color: white;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.5px;
`;

export const Controls = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  padding: 16px;
`;

export const ControlButton = styled.button<{ color: string }>`
  background: ${(p) => p.color};
  border: none;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.2s ease;
  &:hover { transform: scale(1.05); filter: brightness(1.2); }
`;

export const RobotGuide = styled.div`
  position: absolute;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 1rem 1.5rem;
  color: white;
  z-index: 10;
  max-width: 400px;
  width: 90%;

  h4 { margin-bottom: 10px; font-size: 0.9rem; }

  .guide-item {
    font-size: 0.8rem;
    margin-bottom: 4px;
    span { margin-right: 4px; }
  }

  .hint {
    font-size: 0.7rem;
    color: #888;
    margin-top: 8px;
  }
`;
