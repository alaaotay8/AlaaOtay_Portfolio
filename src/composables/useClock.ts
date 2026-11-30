import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

const TIME_ZONE = 'Africa/Tunis'

export function formatLocalTime(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TIME_ZONE }).format(date)
}

/** Alaa's local time, refreshed every 30 s. */
export function useClock(locale: Ref<string>): Ref<string> {
  const time = ref(formatLocalTime(new Date(), locale.value))
  let timer: ReturnType<typeof setInterval> | undefined
  onMounted(() => {
    timer = setInterval(() => {
      time.value = formatLocalTime(new Date(), locale.value)
    }, 30_000)
  })
  onBeforeUnmount(() => clearInterval(timer))
  return time
}
