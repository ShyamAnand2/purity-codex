import AppOrb from './AppOrb';

export default function AppHeader() {
  return (
    <header className="app-header">
      <div className="app-title">
        <AppOrb />
        purity // codex
      </div>
      <div className="app-meta">
        <span>local draft</span>
        <span>⌘K search • click links to jump</span>
      </div>
    </header>
  );
}