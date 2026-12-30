export function welcomeMessage(name: string | null | undefined) {
  const trimmed = typeof name === 'string' ? name.trim() : ''
  return trimmed ? `${trimmed}님 환영합니다` : '환영합니다'
}
