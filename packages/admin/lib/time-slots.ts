const START_MINUTES = 8 * 60;
const END_MINUTES = 23 * 60 + 45;

export const TIME_SLOTS = Array.from(
  { length: (END_MINUTES - START_MINUTES) / 15 + 1 },
  (_, index) => {
    const minutes = START_MINUTES + index * 15;
    const hour = Math.floor(minutes / 60);
    const minute = minutes % 60;
    return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  },
);

export function formatSlot(value: string) {
  const [hour, minute] = value.split(":").map(Number);
  if (!Number.isInteger(hour) || !Number.isInteger(minute)) return value;
  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  return date.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
}
