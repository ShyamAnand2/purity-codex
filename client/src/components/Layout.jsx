// src/components/Layout.jsx
import { useMemo, useState } from 'react';
import AppHeader from './AppHeader';
import IndexPanel from './IndexPanel';
import DetailPanel from './DetailPanel';
import axios from 'axios';

export default function Layout({pages, setPages, currentKind, setCurrentKind, currentId, setCurrentId, search, setSearch}) {
  const filteredPages = useMemo(() => {
    const term = search.toLowerCase().trim();
    return pages
      .filter(p => p.kind === currentKind)
      .filter(p => {
        const hay = [p.title, p.summary, ...(p.tags || [])]
          .join(' ')
          .toLowerCase();
        return hay.includes(term);
      });
  }, [pages, currentKind, search]);

  // e.g. src/api.js or top of App.jsx/Layout.jsx
  const API_BASE=
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';


  // modal + form state
  const [showModal, setShowModal] = useState(false);
  const [mode, setMode] = useState('create');   // 'create' | 'edit'
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    id: '',
    title: '',
    kind: 'character',
    summary: '',
    tags: '',
    role: '',
    bio: '',
    power: '',
    timeline: '',
    notes: '',
    relationships: '',
  });

  // delete confirmation state
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const resetForm = () =>
    setForm({
      id: '',
      title: '',
      kind: 'character',
      summary: '',
      tags: '',
      role: '',
      bio: '',
      power: '',
      timeline: '',
      notes: '',
      relationships: '',
    });

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // open empty form (create)
  const openCreate = () => {
    setMode('create');
    setEditingId(null);
    resetForm();
    setShowModal(true);
  };

  // open prefilled form (edit)
  const openEdit = page => {
    setMode('edit');
    setEditingId(page.id);
    setForm({
      id: page.id,
      title: page.title || '',
      kind: page.kind || 'character',
      summary: page.summary || '',
      tags: (page.tags || []).join(', '),
      role: page.sections?.role || '',
      bio: page.sections?.bio || '',
      power: page.sections?.power || '',
      timeline: (page.sections?.timeline || []).join('\n'),
      notes: page.sections?.notes || '',
      relationships: (page.sections?.relationships || []).join('\n'),
    });
    setShowModal(true);
  };

  const handleSubmit = async () => {
    const payload = {
      id: form.id.trim(),
      title: form.title.trim(),
      kind: form.kind,
      summary: form.summary.trim(),
      tags: form.tags
        .split(',')
        .map(t => t.trim())
        .filter(Boolean),
      sections: {
        role: form.role.trim(),
        bio: form.bio.trim(),
        power: form.power.trim(),
        timeline: form.timeline
          .split('\n')
          .map(t => t.trim())
          .filter(Boolean),
        notes: form.notes.trim(),
        relationships: form.relationships
          .split('\n')
          .map(t => t.trim())
          .filter(Boolean),
      },
    };

    if (!payload.id || !payload.title) {
      alert('Please fill at least ID and Title.');
      return;
    }

    try {
      if (mode === 'create') {
        const res = await axios.post(`${API_BASE}/api/pages`, payload);
        setPages(prev => [...prev, res.data]);
        setCurrentKind(res.data.kind);
        setCurrentId(res.data.id);
      } else {
        const res = await axios.put(`${API_BASE}/api/pages/${editingId}`, payload);
        setPages(prev =>
          prev.map(p => (p.id === editingId ? res.data : p))
        );
        setCurrentKind(res.data.kind);
        setCurrentId(res.data.id);
      }
      setShowModal(false);
      resetForm();
    } catch (err) {
      console.error(err);
      alert('Failed to save page. Check console.');
    }
  };

  const handleDelete = async id => {
    try {
      await axios.delete(`${API_BASE}/api/pages/${id}`);
      setPages(prev => prev.filter(p => p.id !== id));
      setCurrentId(null);
      setShowDeleteConfirm(false);
    } catch (err) {
      console.error(err);
      alert('Failed to delete page. Check console.');
    }
  };

  const selectedPage = pages.find(p => p.id === currentId) || null;

return (
    <>
    {/* Header outside shell */}
    <AppHeader />
    <div className="shell">

      <nav className="panel">
        <div className="panel-inner">
          <div>
            <div className="nav-section-title">Domains</div>
            <div className="nav-group" id="nav-groups">
              {['character', 'faction', 'location', 'lore', 'symbol', 'thread'].map(
                kind => (
                  <div
                    key={kind}
                    className={`nav-pill${kind === currentKind ? ' active' : ''}`}
                    onClick={() => {
                      setCurrentKind(kind);
                      setCurrentId(null);
                    }}
                  >
                    <span className="key">
                      {kind.charAt(0).toUpperCase() + kind.slice(1)}
                    </span>
                    <span className="count">
                      {pages.filter(p => p.kind === kind).length}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
          <div className="nav-footer">
            <div>
              Tip: edit the PAGES array in the file to add or tweak entries.
            </div>
          </div>
        </div>
      </nav>

      <section className="panel">
        <div className="panel-inner">
          <div className="search-box">
            <span className="search-icon">⌘K</span>
            <input
              id="search"
              placeholder="Search names, titles, powers, notes…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="tagline">
            Pages shimmer when they share a thread; follow the glow.
          </div>
          <IndexPanel
            pages={filteredPages}
            currentId={currentId}
            setCurrentId={setCurrentId}
          />
        </div>
      </section>

      <section className="panel">
        <div className="panel-inner" id="detail-root">
          {selectedPage ? (
            <DetailPanel
              page={selectedPage}
              onEdit={openEdit}
              onDelete={id => {
                setDeletingId(id);
                setShowDeleteConfirm(true);
              }}
            />
          ) : (
            <div className="empty-state">
              Select or search for a page on the left to see its threads.
            </div>
          )}
        </div>
      </section>

      {/* Floating add-page button */}
      <button
        type="button"
        className="fab-add-page"
        onClick={openCreate}
        title="Add new page"
      >
        +
      </button>

      {/* Notion link button */}
        <a
        href="https://www.notion.so/purity-248f2693717c809abfeff636f821de55?source=copy_link"
        target="_blank"
        rel="noopener noreferrer"
        className="fab-notion"
        title="Open Notion page"
        >
        <svg
            className="notion-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
        >
            <path d="M14.947 2.53a1.5 1.5 0 00-1.894 0l-6.47 5.31V19.5a1.5 1.5 0 001.5 1.5h9a1.5 1.5 0 001.5-1.5V7.84l-6.636-5.31zm-1.894.42l6.47 5.31V19.5a.5.5 0 01-.5.5h-9a.5.5 0 01-.5-.5V8.26l6.47-5.31a.5.5 0 01.105-.05zM8.5 9a.5.5 0 01.5-.5h7a.5.5 0 010 1H9a.5.5 0 01-.5-.5z"/>
        </svg>
        </a>


      {/* Edit/Create Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div
            className="modal-panel"
            onClick={e => e.stopPropagation()}
          >
            <div className="modal-header">
              <div className="modal-title">
                {mode === 'create' ? 'New Page' : 'Edit Page'}
              </div>
              <span
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                ×
              </span>
            </div>

            <div className="modal-body">
              <div className="modal-grid">
                <div className="modal-field">
                  <label className="modal-label">ID</label>
                  <input
                    className="modal-input"
                    name="id"
                    value={form.id}
                    onChange={handleChange}
                    placeholder="aether-vrakas"
                    disabled={mode === 'edit'}
                  />
                </div>
                <div className="modal-field">
                  <label className="modal-label">Title</label>
                  <input
                    className="modal-input"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Aether Vrakas"
                  />
                </div>
                <div className="modal-field">
                  <label className="modal-label">Kind</label>
                  <select
                    className="modal-select"
                    name="kind"
                    value={form.kind}
                    onChange={handleChange}
                  >
                    <option value="character">Character</option>
                    <option value="faction">Faction</option>
                    <option value="location">Location</option>
                    <option value="lore">Lore</option>
                    <option value="symbol">Symbol</option>
                    <option value="thread">Thread</option>
                  </select>
                </div>
                <div className="modal-field">
                  <label className="modal-label">Tags (comma separated)</label>
                  <input
                    className="modal-input"
                    name="tags"
                    value={form.tags}
                    onChange={handleChange}
                    placeholder="Butcher of the Alkian Navy, Infinity"
                  />
                </div>
              </div>

              <div className="modal-field">
                <label className="modal-label">Summary</label>
                <textarea
                  className="modal-textarea"
                  name="summary"
                  value={form.summary}
                  onChange={handleChange}
                />
              </div>

              <div className="modal-grid">
                <div className="modal-field">
                  <label className="modal-label">Role</label>
                  <textarea
                    className="modal-textarea"
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                  />
                </div>
                <div className="modal-field">
                  <label className="modal-label">Bio</label>
                  <textarea
                    className="modal-textarea"
                    name="bio"
                    value={form.bio}
                    onChange={handleChange}
                  />
                </div>
                <div className="modal-field">
                  <label className="modal-label">Power</label>
                  <textarea
                    className="modal-textarea"
                    name="power"
                    value={form.power}
                    onChange={handleChange}
                  />
                </div>
                <div className="modal-field">
                  <label className="modal-label">Timeline (one per line)</label>
                  <textarea
                    className="modal-textarea"
                    name="timeline"
                    value={form.timeline}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="modal-grid">
                <div className="modal-field">
                  <label className="modal-label">Notes</label>
                  <textarea
                    className="modal-textarea"
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                  />
                </div>
                <div className="modal-field">
                  <label className="modal-label">Relationships (one per line)</label>
                  <textarea
                    className="modal-textarea"
                    name="relationships"
                    value={form.relationships}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn-secondary"
                type="button"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                className="btn-primary"
                type="button"
                onClick={handleSubmit}
              >
                {mode === 'create' ? 'Save Page' : 'Update Page'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {showDeleteConfirm && deletingId && (
        <div
          className="modal-backdrop"
          onClick={() => setShowDeleteConfirm(false)}
        >
          <div
            className="modal-panel"
            onClick={e => e.stopPropagation()}
          >
            <div className="modal-header">
              <div className="modal-title">Delete Page</div>
              <span
                className="modal-close"
                onClick={() => setShowDeleteConfirm(false)}
              >
                ×
              </span>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
                Are you sure you want to delete this page? This action cannot be undone.
              </p>
              <p style={{ 
                color: 'var(--danger)', 
                fontSize: '12px', 
                marginTop: '8px' 
              }}>
                {pages.find(p => p.id === deletingId)?.title}
              </p>
            </div>
            <div className="modal-footer">
              <button
                className="btn-secondary"
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </button>
              <button
                className="delete-confirm"
                type="button"
                onClick={() => handleDelete(deletingId)}
              >
                Delete Page
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
