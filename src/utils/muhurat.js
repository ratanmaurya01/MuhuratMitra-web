function getLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function addDays(dateString, days) {
  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  date.setUTCDate(date.getUTCDate() + days);

  return date.toISOString().slice(0, 10);
}

function getDateDifference(startDate, endDate) {
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);

  return Math.floor((end - start) / 86400000);
}

function formatDate(dateString) {
  if (!dateString) return "";

  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    weekday: "short",
    timeZone: "UTC",
  }).format(date);
}

function getScoreLabel(score) {
  if (score >= 85) return "Excellent";
  if (score >= 75) return "Auspicious";
  if (score >= 65) return "Favorable";
  return "Average";
}

function getScoreColor(score) {
  if (score >= 85) return "text-primary";
  if (score >= 70) return "text-gold";
  return "text-muted-foreground";
}


export { getLocalDateString, addDays, getDateDifference, formatDate, getScoreLabel, getScoreColor };
