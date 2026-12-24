export interface PyonBusinessHoursOptions {
  timeZone?: string;
  weekdays?: number[];
  startHour?: number;
  startMinute?: number;
  endHour?: number;
  endMinute?: number;
  openText?: string;
  closedText?: string;
  dotSelector?: string;
  bubbleSelector?: string;
}

const PYON_WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/**
 * Actualiza puntos y texto de estado en vivo según horario laboral configurable.
 */
export function initPyonBusinessHours(options: PyonBusinessHoursOptions = {}): () => void {
  if (typeof window === 'undefined') return () => {};
  const timeZone = options.timeZone ?? 'America/Santiago';
  const weekdays = options.weekdays ?? [1, 2, 3, 4, 5];
  const startMins = (options.startHour ?? 9) * 60 + (options.startMinute ?? 0);
  const endMins = (options.endHour ?? 18) * 60 + (options.endMinute ?? 30);
  const openText = options.openText ?? 'En línea ahora';
  const closedText = options.closedText ?? 'Fuera de horario';
  const dotSelector = options.dotSelector ?? '.partner-status-dot';
  const bubbleSelector = options.bubbleSelector ?? '#pyon-floating-contact';

  const checkSchedule = () => {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone,
        weekday: 'short',
        hour: 'numeric',
        minute: 'numeric',
        hour12: false,
      }).formatToParts(new Date());

      const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? '';
      const dayNum = PYON_WEEKDAY_MAP[weekdayStr] ?? -1;
      const hour = Number.parseInt(parts.find((p) => p.type === 'hour')?.value ?? '0', 10);
      const minute = Number.parseInt(parts.find((p) => p.type === 'minute')?.value ?? '0', 10);
      const currentMins = hour * 60 + minute;
      const isOpen = weekdays.includes(dayNum) && currentMins >= startMins && currentMins <= endMins;

      for (const dot of document.querySelectorAll<HTMLElement>(dotSelector)) {
        dot.className = isOpen
          ? 'partner-status-dot absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-xs'
          : 'partner-status-dot absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-white shadow-xs';
        dot.setAttribute('title', isOpen ? openText : closedText);
      }

      const floatingBubble = document.querySelector<HTMLElement>(bubbleSelector);
      if (floatingBubble) {
        const dot = floatingBubble.querySelector('.floating-status-dot');
        const text = floatingBubble.querySelector('.floating-status-text');
        if (dot) {
          dot.innerHTML = isOpen
            ? '<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white"></span>'
            : '<span class="relative inline-flex rounded-full h-3 w-3 bg-amber-400 border-2 border-white"></span>';
        }
        if (text) {
          text.textContent = isOpen ? openText : closedText;
          text.className = isOpen
            ? 'floating-status-text text-[11px] font-semibold text-emerald-600 mt-0.5'
            : 'floating-status-text text-[11px] font-semibold text-amber-600 mt-0.5';
        }
      }
    } catch (err) {
      console.warn('[PyonBusinessHours] Error calculando horario comercial:', err);
    }
  };

  checkSchedule();
  const intervalId = window.setInterval(checkSchedule, 60000);
  return () => window.clearInterval(intervalId);
}
