export interface ThemeColors {
  bg: string;
  fg: string;
  accent: string;
  accent2: string;
  muted: string;
  border: string;
  error: string;
  success: string;
}

export interface Theme {
  name: string;
  id: string;
  colors: ThemeColors;
}

export const themes: Theme[] = [
  {
    name: 'Gruvbox',
    id: 'gruvbox',
    colors: {
      bg: '#282828',
      fg: '#ebdbb2',
      accent: '#fabd2f',
      accent2: '#83a598',
      muted: '#928374',
      border: '#504945',
      error: '#fb4934',
      success: '#b8bb26',
    },
  },
  {
    name: 'Nord',
    id: 'nord',
    colors: {
      bg: '#2e3440',
      fg: '#eceff4',
      accent: '#88c0d0',
      accent2: '#81a1c1',
      muted: '#4c566a',
      border: '#3b4252',
      error: '#bf616a',
      success: '#a3be8c',
    },
  },
  {
    name: 'Dracula',
    id: 'dracula',
    colors: {
      bg: '#282a36',
      fg: '#f8f8f2',
      accent: '#bd93f9',
      accent2: '#8be9fd',
      muted: '#6272a4',
      border: '#44475a',
      error: '#ff5555',
      success: '#50fa7b',
    },
  },
  {
    name: 'Monokai',
    id: 'monokai',
    colors: {
      bg: '#272822',
      fg: '#f8f8f2',
      accent: '#f92672',
      accent2: '#66d9ef',
      muted: '#75715e',
      border: '#3e3d32',
      error: '#f92672',
      success: '#a6e22e',
    },
  },
  {
    name: 'Solarized Dark',
    id: 'solarized',
    colors: {
      bg: '#002b36',
      fg: '#839496',
      accent: '#b58900',
      accent2: '#268bd2',
      muted: '#586e75',
      border: '#073642',
      error: '#dc322f',
      success: '#859900',
    },
  },
  {
    name: 'Tokyo Night',
    id: 'tokyo',
    colors: {
      bg: '#1a1b26',
      fg: '#c0caf5',
      accent: '#7aa2f7',
      accent2: '#bb9af7',
      muted: '#565f89',
      border: '#292e42',
      error: '#f7768e',
      success: '#9ece6a',
    },
  },
];

export const DEFAULT_THEME_ID = 'gruvbox';

export function getThemeById(id: string): Theme {
  return themes.find((t) => t.id === id) ?? themes[0];
}

export function applyThemeColors(colors: ThemeColors): void {
  const root = document.documentElement;
  root.style.setProperty('--bg', colors.bg);
  root.style.setProperty('--fg', colors.fg);
  root.style.setProperty('--accent', colors.accent);
  root.style.setProperty('--accent-2', colors.accent2);
  root.style.setProperty('--muted', colors.muted);
  root.style.setProperty('--border', colors.border);
  root.style.setProperty('--error', colors.error);
  root.style.setProperty('--success', colors.success);
}

export const BANNER = `                               _
 __   ___ __  _ __ ___     ___| |__
 \\ \\ / / '_ \\| '__/ _ \\   / __| '_ \\
  \\ V /| |_) | | | (_) |_ \\__ \\ | | |
   \\_/ | .__/|_|  \\___/(_)|___/_| |_|
       |_|

  Welcome to vpro.sh
  Type 'help' to see available commands.`;

export const NEOFETCH_ART = `     ██╗   ██╗██████╗ ██████╗  ██████╗
     ██║   ██║██╔══██╗██╔══██╗██╔═══██╗
     ██║   ██║██████╔╝██████╔╝██║   ██║
     ╚██╗ ██╔╝██╔═══╝ ██╔══██╗██║   ██║
      ╚████╔╝ ██║     ██║  ██║╚██████╔╝
       ╚═══╝  ╚═╝     ╚═╝  ╚═╝ ╚═════╝`;
