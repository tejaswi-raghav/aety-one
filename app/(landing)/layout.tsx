import '@fontsource-variable/bodoni-moda/opsz.css';
import '@fontsource-variable/bodoni-moda/opsz-italic.css';
import '@fontsource-variable/inter-tight';
import './landing.css';
import './places.css';
import './world.css';
import './story.css';

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return <div className="lp">{children}</div>;
}
