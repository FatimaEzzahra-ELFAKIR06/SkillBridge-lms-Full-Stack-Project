export const getInitials = (fullName = "") => {
  if (!fullName) return "?";

  const parts = fullName.trim().split(" ");

  if (parts.length === 1) {
    return parts[0][0].toUpperCase();
  }

  return (
    parts[0][0].toUpperCase() +
    parts[parts.length - 1][0].toUpperCase()
  );
};
