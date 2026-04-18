/**
 * Utility functions used across the application.
 */

/** Format a timestamp (ISO string or seconds) into a readable time. */
export const formatTime = (timestamp: any): string => {
  if (!timestamp) return "";

  let date: Date;
  if (typeof timestamp === "string") {
    date = new Date(timestamp);
  } else if (timestamp.seconds) {
    date = new Date(timestamp.seconds * 1000);
  } else {
    return "";
  }

  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

/** Format a date for conversation list display (e.g. "Today", "Yesterday", or date). */
export const formatDate = (timestamp: any): string => {
  if (!timestamp) return "";

  let date: Date;
  if (typeof timestamp === "string") {
    date = new Date(timestamp);
  } else if (timestamp.seconds) {
    date = new Date(timestamp.seconds * 1000);
  } else {
    return "";
  }

  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const oneDay = 24 * 60 * 60 * 1000;

  if (diff < oneDay && now.getDate() === date.getDate()) return "Today";
  if (diff < 2 * oneDay) return "Yesterday";

  return date.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
  });
};

/** Truncate text to a max length with ellipsis. */
export const truncate = (text: string, maxLength: number): string => {
  if (!text) return "";
  return text.length <= maxLength ? text : text.slice(0, maxLength) + "...";
};
