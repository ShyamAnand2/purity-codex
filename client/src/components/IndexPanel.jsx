// src/components/IndexPanel.jsx
export default function IndexPanel({ pages, currentId, setCurrentId }) {
  return (
    <ul className="index-list">
      {pages.length === 0 ? (
        <li className="index-item">
          <div className="index-summary">Nothing here yet.</div>
        </li>
      ) : (
        pages.map(p => (
          <li
            key={p.id}
            className={`index-item${p.id === currentId ? ' active' : ''}`}
            onClick={() => setCurrentId(p.id)}
          >
            <div className="index-title-row">
              <div className="index-title">{p.title}</div>
              <div className="index-kind">
                {p.kind.toUpperCase()} {/* e.g. CHARACTERS */}
              </div>
            </div>

            {/* Optional summary under title */}
            {/* <div className="index-summary">{p.summary}</div> */}

            {/* THIS is what makes it look like img-1 */}
            <div className="index-tags">
              {(p.tags || []).slice(0, 3).map(t => (
                <span key={t} className="pill">
                  {t}
                </span>
              ))}
            </div>
          </li>
        ))
      )}
    </ul>
  );
}
