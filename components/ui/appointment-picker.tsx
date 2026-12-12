"use client";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { format, parseISO, startOfDay, addDays } from "date-fns";
type Props = {
  day: string;
  onDay: (day: string) => void;
  slot: string;
  onSlot: (slot: string) => void;
  slots: number[];
  available: (n: number) => unknown;
  slotLabel: (n: number) => string;
};
export function AppointmentPicker({
  day,
  onDay,
  slot,
  onSlot,
  slots,
  available,
  slotLabel,
}: Props) {
  const today = startOfDay(new Date()),
    last = addDays(today, 13),
    date = day ? parseISO(day) : today;
  return (
    <div className="schedule-wrap">
      <div className="schedule-picker">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(newDate) => {
            if (newDate) {
              onDay(format(newDate, "yyyy-MM-dd"));
              onSlot("");
            }
          }}
          disabled={[{ before: today }, { after: last }]}
          startMonth={today}
          endMonth={last}
          className="salon-calendar"
          required
        />
        <div className="schedule-time">
          <div className="schedule-day">
            <span>AVAILABLE TIMES</span>
            <strong>{format(date, "EEEE, d MMM")}</strong>
          </div>
          <ScrollArea className="schedule-scroll" data-lenis-prevent>
            <div className="schedule-slot-list">
              {slots.map((n) => (
                <Button
                  key={n}
                  variant={slot === String(n) ? "default" : "outline"}
                  size="sm"
                  className={slot === String(n) ? "chosen" : ""}
                  aria-pressed={slot === String(n)}
                  onClick={() => onSlot(String(n))}
                  disabled={!available(n)}
                >
                  {slotLabel(n)}
                </Button>
              ))}
              {!slots.some((n) => available(n)) && (
                <p>No available slots for this duration.</p>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
      <div className="schedule-caption" aria-live="polite">
        {slot
          ? format(date, "EEEE, d MMM") + " · " + slotLabel(Number(slot))
          : "Select a date and available time."}
        <span>Demo availability · next 14 days</span>
      </div>
    </div>
  );
}
