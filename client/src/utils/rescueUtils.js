export const getRescueStatus = (listing, now = Date.now()) => {
  const start = new Date(listing.saleStart).getTime();
  const end = new Date(listing.saleEnd).getTime();
  const deadline = listing.safeConsumptionDeadline ? new Date(listing.safeConsumptionDeadline).getTime() : end;
  if (!listing.isAvailable || Number(listing.quantity) <= 0) return "Sold Out";
  if (now < start) return "Upcoming";
  if (now >= end || now >= deadline) return "Sale Ended";
  if (end - now <= 30 * 60 * 1000) return "Ending Soon";
  return "Live Sale";
};

export const isPurchasable = (listing, now = Date.now()) =>
  ["Live Sale", "Ending Soon"].includes(getRescueStatus(listing, now)) && Number(listing.quantity) > 0;

export const formatRescueDate = (value) =>
  new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));

export const formatCountdown = (value, now = Date.now()) => {
  const seconds = Math.max(0, Math.floor((new Date(value).getTime() - now) / 1000));
  const hours = Math.floor(seconds / 3600).toString().padStart(2, "0");
  const minutes = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
  const remainingSeconds = (seconds % 60).toString().padStart(2, "0");
  return `${hours}:${minutes}:${remainingSeconds}`;
};

export const discountPercent = (listing) =>
  Math.round(((Number(listing.originalPrice) - Number(listing.rescuePrice)) / Number(listing.originalPrice)) * 100);
