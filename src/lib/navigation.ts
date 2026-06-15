export function navigateToGui(): void {
  localStorage.setItem('vpro-mode', 'gui');
  window.location.assign('/gui/');
}

export function navigateToVim(): void {
  localStorage.setItem('vpro-mode', 'vim');
  window.location.assign('/');
}
