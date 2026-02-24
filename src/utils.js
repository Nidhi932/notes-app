export const COLORS = ["#B38BFA", "#FF79F2", "#43E6FC", "#F19576", "#0047FF", "#6691FF"];

export function getInitials(name) {
  if (!name) return "";
  const words = name.trim().split(/\s+/);
  if (words.length === 1) return words[0][0].toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function formatDateTime(ts) {
  const d = new Date(ts);
  const day = d.getDate();
  const month = d.toLocaleString("en-US", { month: "short" });
  const year = d.getFullYear();
  const hours = d.getHours();
  const mins = d.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  const h = (hours % 12 || 12).toString().padStart(2, "0");
  return `${day} ${month} ${year} • ${h}:${mins} ${ampm}`;
}

export function loadData() {
  try {
    const groups = JSON.parse(localStorage.getItem("pn_groups") || "[]");
    const notes = JSON.parse(localStorage.getItem("pn_notes") || "{}");
    return { groups, notes };
  } catch {
    return { groups: [], notes: {} };
  }
}

export function saveData(groups, notes) {
  localStorage.setItem("pn_groups", JSON.stringify(groups));
  localStorage.setItem("pn_notes", JSON.stringify(notes));
}
