export function uid() {
  const head = Date.now().toString(36)
  const tail = Math.random().toString(36).slice(3)

  return head.concat(tail)
}