/** Remembers, for this browser tab, that the visitor is already inside. */
const KEY = 'gate-unlocked'

/**
 * Runs in <head> before first paint. Links to a section or to another page
 * skip the gate as well.
 */
export const gateScript = `(function(){var d=document.documentElement,u=location.pathname!=='/'||location.hash;try{u=u||sessionStorage.getItem('${KEY}')}catch(e){}if(u)d.setAttribute('data-unlocked','')})()`

export const isUnlocked = () =>
  document.documentElement.hasAttribute('data-unlocked')

export function unlock() {
  document.documentElement.setAttribute('data-unlocked', '')
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    // Storage is blocked: the gate simply shows again on the next load.
  }
}

export function lock() {
  document.documentElement.removeAttribute('data-unlocked')
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    // Nothing was stored.
  }
}
