/** Extra delay for page intro animations while the route curtain lifts. */
let introDelay = 0

export function setIntroDelay(s: number) {
  introDelay = s
}

export function takeIntroDelay() {
  const d = introDelay
  introDelay = 0
  return d
}
