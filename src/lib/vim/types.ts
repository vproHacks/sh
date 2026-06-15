export type VimInputMode = 'normal' | 'command' | 'search';

export type BufferKind = 'directory' | 'post' | 'help' | 'about' | 'projects';

export interface VimBuffer {
  kind: BufferKind;
  name: string;
  /** Post slug when kind === 'post' */
  slug?: string;
  /** Lines used for cursor motion / search / directory selection */
  lines: string[];
}

export interface SearchState {
  query: string;
  matches: number[];
  index: number;
}

export const EX_COMMANDS = [
  'q',
  'quit',
  'q!',
  'gui',
  'e',
  'edit',
  'posts',
  'about',
  'projects',
  'theme',
  'help',
] as const;
