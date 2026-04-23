let toastTimer: ReturnType<typeof setTimeout> | undefined

export function showToast(msg: string, _kind: 'success' | 'info' | 'error' = 'success') {
  const el = document.getElementById('toast')
  if (!el) return
  el.textContent = msg
  el.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    el.classList.remove('show')
  }, 2400)
}
