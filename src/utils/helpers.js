export function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function formatYearRange(start, end) {
  return end ? `${start} – ${end}` : `${start} – Present`
}
