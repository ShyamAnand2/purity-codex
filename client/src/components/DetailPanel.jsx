// src/components/DetailPanel.jsx
export default function DetailPanel({ page, onEdit, onDelete }) {
  if (!page) return <div className="empty-state">Select a page.</div>;

  const renderSection = (title, content) => (
    <div className="section">
      <h3>{title}</h3>
      {Array.isArray(content)
        ? content.map((c, i) => <p key={i}>{c}</p>)
        : <p>{content}</p>}
    </div>
  );

  return (
    <>
      <div className="detail-header">
        <div>
          <div className="detail-title">{page.title}</div>
          <div className="detail-kind">{page.kind}</div>
        </div>
        <div className="detail-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onEdit && onEdit(page)}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn-danger"
            onClick={() => onDelete && onDelete(page.id)}
          >
            Delete
          </button>
        </div>
      </div>

      <div className="detail-summary">{page.summary}</div>

      <div className="detail-grid">
        <div className="detail-main">
          {page.sections?.role && renderSection('Role in saga', page.sections.role)}
          {page.sections?.bio && renderSection('Origin & history', page.sections.bio)}
          {page.sections?.power && renderSection('Power & mechanics', page.sections.power)}
          {page.sections?.timeline && (
            <div className="section">
              <h3>Timeline beats</h3>
              <ul>{page.sections.timeline.map((t, i) => <li key={i}>{t}</li>)}</ul>
            </div>
          )}
          {page.sections?.notes && renderSection('Author notes', page.sections.notes)}
        </div>

        <div className="detail-side">
          <div className="section">
            <h3>Meta</h3>
            <div className="meta-row">
              <span className="pill">{page.kind}</span>
              {(page.tags || []).slice(0, 4).map(t => (
                <span key={t} className="pill">{t}</span>
              ))}
            </div>
          </div>

          {page.sections?.relationships && (
            <div className="section">
              <h3>Key relationships</h3>
              <ul>
                {page.sections.relationships.map((rel, i) => (
                  <li key={i}>{rel}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="section">
            <h3>Backlinks</h3>
            <p>
              (Backlinks omitted for brevity)
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
