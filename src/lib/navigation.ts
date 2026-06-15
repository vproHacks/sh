export function navigateToGui(): void {
  localStorage.setItem('vpro-mode', 'gui');
  window.location.assign('/gui/');
}

export function navigateToTerminal(): void {
  localStorage.setItem('vpro-mode', 'terminal');
  window.location.assign('/');
}
