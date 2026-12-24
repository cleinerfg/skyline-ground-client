export const formatDate = (
  isoUtc: string,
  locale = "pt-BR",
  timeZone = "UTC",
): string =>
  new Date(isoUtc).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  });

export const formatShortDate = (
  isoUtc: string,
  locale = "pt-BR",
  timeZone = "UTC",
): string =>
  new Date(isoUtc).toLocaleDateString(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone,
  });
