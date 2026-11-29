// Sends every Calendly booking link through the /book qualification form first.
// The original Calendly link is kept, so people land on the same calendar after the form.

const CALENDLY = /^https?:\/\/(www\.)?calendly\.com\//i

export const DEFAULT_CALENDLY =
  'https://calendly.com/shrey-jain-transparentstories/60-minute-meeting-clone'

export function toBookingHref(href?: string): string | undefined {
  if (href && CALENDLY.test(href)) {
    return `/book?next=${encodeURIComponent(href)}#apply`
  }
  return href
}

export function safeCalendly(next?: string | null): string {
  return next && CALENDLY.test(next) ? next : DEFAULT_CALENDLY
}
