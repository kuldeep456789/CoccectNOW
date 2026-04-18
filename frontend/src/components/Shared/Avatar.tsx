import styled from "styled-components";

interface AvatarProps {
  src: string | null;
  name: string;
  size?: string;
}

const AvatarContainer = styled.div<{ $size: string }>`
  width: ${(p) => p.$size};
  height: ${(p) => p.$size};
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: calc(${(p) => parseInt(p.$size)} * 0.4 / 16 * 1rem);
  color: white;
  background: linear-gradient(135deg, #005ab4, #0873df);
  text-transform: uppercase;
`;

const AvatarImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

/**
 * User avatar with image or fallback initials.
 * Displays the first letter of the user's name when no image is available.
 */
export function Avatar({ src, name, size = "40px" }: AvatarProps) {
  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
    : "?";

  return (
    <AvatarContainer $size={size}>
      {src ? (
        <AvatarImage src={src} alt={name} onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }} />
      ) : (
        initials
      )}
    </AvatarContainer>
  );
}
