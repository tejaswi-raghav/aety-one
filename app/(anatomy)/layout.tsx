import '@fontsource-variable/inter-tight';
import '@fontsource/barlow-condensed/200.css';
import '@fontsource/barlow-condensed/300.css';
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/ibm-plex-mono/400.css';
import './a2.css';
import { Shell } from '@/components/a2/Shell';

export default function AnatomyLayout({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>;
}
