
export function formatDate(createdAt) {
  if (!createdAt) return "";

  const date = new Date(createdAt);

  // Options for formatting
  const options = {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  };

  return date.toLocaleString("en-US", options);
}
