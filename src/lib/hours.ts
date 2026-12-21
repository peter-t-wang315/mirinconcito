import { restaurant } from "./restaurant";

type Day = (typeof restaurant.hours)[number];

export type HoursGroup = {
  label: string;
  open: string | null;
  close: string | null;
  // Closes after midnight.
  late: boolean;
};

// "11:00 am" -> "11 am", "9:30 pm" stays "9:30 pm".
function shortTime(time: string) {
  return time.replace(":00", "");
}

function label(days: Day[]) {
  const first = days[0].day;
  const last = days[days.length - 1].day;
  if (days.length === 1) return first;
  if (days.length === 2) return `${first.slice(0, 3)} and ${last.slice(0, 3)}`;
  return `${first.slice(0, 3)} to ${last.slice(0, 3)}`;
}

// Merges consecutive days that share the same hours.
export function groupedHours(): HoursGroup[] {
  const runs: Day[][] = [];
  for (const day of restaurant.hours) {
    const run = runs[runs.length - 1];
    if (run && run[0].open === day.open && run[0].close === day.close) run.push(day);
    else runs.push([day]);
  }
  return runs.map((run) => {
    const { open, close } = run[0];
    return {
      label: label(run),
      open: open && shortTime(open),
      close: close && shortTime(close),
      late: !!close?.endsWith("am"),
    };
  });
}
