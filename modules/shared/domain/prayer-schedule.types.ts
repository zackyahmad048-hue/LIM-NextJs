// modules/shared/domain/prayer-schedule.types.ts
// Prayer schedule types for dashboard right column

export interface PrayerTimes {
  subuh: string
  terbit: string
  dzuhur: string
  ashar: string
  maghrib: string
  isya: string
}

export interface PrayerScheduleResult {
  /** Today's prayer times, or null if no schedule for today */
  times: PrayerTimes | null
  /** Location name from active falak config, or null if no active config */
  location: string | null
  /** Whether to show the card (has both config and schedule) */
  showCard: boolean
}