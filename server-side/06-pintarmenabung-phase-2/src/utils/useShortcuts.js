import { useEffect } from 'react'

export default function useShortcuts(handlers) {
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        handlers.escape?.()
        return
      }

      if (!e.altKey) {
        return
      }

      const actions = {
        KeyW: handlers.wallet,
        KeyN: handlers.transaction,
        KeyT: handlers.transfer,
      }

      if (actions[e.code]) {
        e.preventDefault()
        actions[e.code]()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  })
}
