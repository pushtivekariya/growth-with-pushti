import { BRAND, NAV_LINKS, UPWORK_URL } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap navin">
        <a className="brand" href="#top">
          Growth <i>with</i> Pushti
          <span className="sr-only"> {BRAND}</span>
        </a>
        <nav aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <ThemeToggle />
        <a className="btn" href={UPWORK_URL} target="_blank" rel="noopener">
          Hire me on Upwork
        </a>
      </div>
    </header>
  );
}
