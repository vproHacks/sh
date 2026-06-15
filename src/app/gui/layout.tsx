import { GuiShell } from '@/components/gui/GuiShell';

export default function GuiLayout({ children }: { children: React.ReactNode }) {
  return <GuiShell>{children}</GuiShell>;
}
