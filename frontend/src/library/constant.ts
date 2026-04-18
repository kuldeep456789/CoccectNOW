/**
 * Resolve an image URL. Handles:
 * - Full URLs (http/https) — returned as-is
 * - Relative paths — prefixed with the backend URL
 */
export const IMAGE_PROXY = (url: string): string => {
  if (!url) return "";
  if (url.startsWith("http") || url.startsWith("https")) return url;
  const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:5001";
  return `${baseUrl}${url.startsWith("/") ? "" : "/"}${url}`;
};

export const FILE_ICON = (extension: string): string =>
  `https://img.icons8.com/color/48/${extension}.png`;

export const DEFAULT_AVATAR = "";
export const RANDOM_AVATAR = "";

/** Emoji reaction config for the chat UI. */
export const REACTIONS_UI: Record<string, { icon: string; gif: string }> = {
  Like: { icon: "/reactions/icon/like.svg", gif: "/reactions/gif/like.gif" },
  Love: { icon: "/reactions/icon/love.svg", gif: "/reactions/gif/love.gif" },
  Care: { icon: "/reactions/icon/care.svg", gif: "/reactions/gif/care.gif" },
  Haha: { icon: "/reactions/icon/haha.svg", gif: "/reactions/gif/haha.gif" },
  Wow: { icon: "/reactions/icon/wow.svg", gif: "/reactions/gif/wow.gif" },
  Sad: { icon: "/reactions/icon/sad.svg", gif: "/reactions/gif/sad.gif" },
  Angry: { icon: "/reactions/icon/angry.svg", gif: "/reactions/gif/angry.gif" },
};
