import { useQueryState } from '../../utils/router';
import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Check, X } from 'lucide-react';
import { apiRequest, fileUrl } from '../../utils/api';
import { ProtectedImage } from '../ProtectedFile';
import ImageUpload from './ImageUpload';

/**
 * Admin > Settings: manage dropdown values used across the apps.
 * Values can only be added or edited. There is no delete; an edited value
 * can be marked Inactive so apps stop offering it.
 * Every value can carry a short description and a picture. The crane type picture is what the
 * customer sees on the first Book a Crane step.
 */
export const SettingsDropdowns = () => {
  const [types, setTypes] = useState([]);
  const [typeParam, setTypeParam] = useQueryState('list', null);
  // the first list is shown until another one is chosen; the choice is kept in the address
  const activeType = typeParam !== null ? Number(typeParam) : (types[0] ? types[0].type : null);
  const setActiveType = (type) => setTypeParam(String(type));
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ name: '', image: '' });
  const [editingId, setEditingId] = useState(null);
  const [edit, setEdit] = useState({ name: '', description: '', image: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const loadTypes = useCallback(async () => {
    try {
      const res = await apiRequest('/admin/settings/dropdown-types', { method: 'POST' });
      setTypes(res.data);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const loadItems = useCallback(async () => {
    if (activeType === null) return;
    setLoading(true);
    try {
      const res = await apiRequest('/admin/settings/dropdowns/list', { method: 'POST', body: { type: activeType, min: 0, max: 100 } });
      setItems(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [activeType]);

  useEffect(() => {
    loadTypes();
  }, [loadTypes]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const run = async (fn) => {
    setError('');
    try {
      await fn();
      await Promise.all([loadItems(), loadTypes()]);
    } catch (err) {
      setError(err.message);
    }
  };

  const addItem = (e) => {
    e.preventDefault();
    if (!newItem.name.trim()) return;
    run(async () => {
      await apiRequest('/admin/settings/dropdowns', {
        method: 'POST',
        body: { type: activeType, name: newItem.name.trim(), image: newItem.image || undefined },
      });
      setNewItem({ name: '', image: '' });
    });
  };

  const saveEdit = (id) =>
    run(async () => {
      await apiRequest(`/admin/settings/dropdowns/${id}`, {
        method: 'PUT',
        body: { name: edit.name, description: edit.description, image: edit.image },
      });
      setEditingId(null);
    });

  const toggleStatus = (item) =>
    run(() =>
      apiRequest(`/admin/settings/dropdowns/${item.id}`, {
        method: 'PUT',
        body: { status: item.status === 0 ? 1 : 0 },
      })
    );

  const cardStyle = {
    background: 'var(--dash-card)',
    border: '1px solid var(--dash-border)',
    borderRadius: '12px',
  };

  const inputStyle = {
    height: '38px',
    padding: '0 12px',
    background: 'var(--dash-input-bg)',
    border: '1px solid var(--dash-input-border)',
    borderRadius: '8px',
    color: 'var(--dash-text-body)',
    fontSize: '13px',
  };

  const activeName = types.find((t) => t.type === activeType)?.name || 'Dropdown';
  // crane types are the ones whose picture matters most
  const showsPictures = activeType === 6;

  return (
    <div className="cranezo-content-view animate-fade-in" style={{ flexDirection: 'row', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <div style={{ ...cardStyle, padding: '8px', width: '260px', flexShrink: 0 }}>
        {types.map((t) => (
          <button
            key={t.type}
            type="button"
            className={`cranezo-nav-item ${activeType === t.type ? 'active' : ''}`}
            style={{ width: '100%', justifyContent: 'space-between' }}
            onClick={() => {
              setActiveType(t.type);
              setEditingId(null);
              setError('');
            }}
          >
            <span>{t.name}</span>
            <span style={{ fontSize: '11px', opacity: 0.7 }}>{t.active}/{t.total}</span>
          </button>
        ))}
      </div>

      <div style={{ ...cardStyle, padding: '16px', flex: 1, minWidth: '320px', position: 'sticky', top: 16 }}>
        <h3 style={{ margin: '0 0 4px', color: 'var(--dash-text-title)' }}>{activeName}</h3>
        {showsPictures && (
          <p style={{ margin: '0 0 12px', fontSize: '12px', color: 'var(--dash-text-subtle)' }}>
            The picture of each crane type is shown to customers on the first Book a Crane step.
          </p>
        )}

        <form onSubmit={addItem} style={{ display: 'flex', gap: '8px', marginBottom: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          {showsPictures && (
            <ImageUpload value={newItem.image} onChange={(image) => setNewItem({ ...newItem, image })} width={90} height={60} label="Picture" />
          )}
          <input
            value={newItem.name}
            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
            placeholder="Add a new value"
            style={{ ...inputStyle, flex: 1, minWidth: 180 }}
          />
          <button type="submit" className="cranezo-btn-primary-amber">
            <Plus size={14} /> Add
          </button>
        </form>

        {error && <p style={{ color: '#ef4444', margin: '0 0 12px' }}>{error}</p>}

        <div className="cranezo-table-container">
          <table className="cranezo-table" style={{ minWidth: '520px' }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Picture</th>
                <th>Name</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} style={{ opacity: item.status === 0 ? 1 : 0.55 }}>
                  <td>{item.id}</td>
                  <td>
                    {editingId === item.id ? (
                      <ImageUpload value={edit.image} onChange={(image) => setEdit({ ...edit, image })} width={90} height={60} label="Picture" />
                    ) : item.image ? (
                      <ProtectedImage src={item.image} alt="" style={{ width: 72, height: 48, objectFit: 'cover', borderRadius: 6 }} />
                    ) : (
                      <span style={{ color: 'var(--dash-text-subtle)', fontSize: 12 }}>none</span>
                    )}
                  </td>
                  <td style={{ whiteSpace: 'normal', minWidth: 220 }}>
                    {editingId === item.id ? (
                      <>
                        <input
                          value={edit.name}
                          onChange={(e) => setEdit({ ...edit, name: e.target.value })}
                          style={{ ...inputStyle, height: '32px', width: '100%', boxSizing: 'border-box', marginBottom: 6 }}
                          autoFocus
                        />
                        <input
                          value={edit.description}
                          onChange={(e) => setEdit({ ...edit, description: e.target.value })}
                          placeholder="Short description (shown under the name in the app)"
                          style={{ ...inputStyle, height: '32px', width: '100%', boxSizing: 'border-box' }}
                        />
                      </>
                    ) : (
                      <>
                        {item.name}
                        {item.description && item.description !== item.name && (
                          <div style={{ fontSize: 11, color: 'var(--dash-text-subtle)' }}>{item.description}</div>
                        )}
                      </>
                    )}
                  </td>
                  <td>{item.status_label}</td>
                  <td style={{ display: 'flex', gap: '6px' }}>
                    {editingId === item.id ? (
                      <>
                        <button type="button" className="cranezo-btn-primary-amber" onClick={() => saveEdit(item.id)} title="Save">
                          <Check size={14} />
                        </button>
                        <button type="button" className="cranezo-btn-secondary" onClick={() => setEditingId(null)} title="Cancel">
                          <X size={14} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="cranezo-btn-secondary"
                          onClick={() => {
                            setEditingId(item.id);
                            setEdit({ name: item.name, description: item.description || '', image: item.image || '' });
                          }}
                          title="Edit"
                        >
                          <Pencil size={14} />
                        </button>
                        <button type="button" className="cranezo-btn-secondary" onClick={() => toggleStatus(item)}>
                          {item.status === 0 ? 'Set Inactive' : 'Set Active'}
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
              {!loading && items.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: '24px', color: 'var(--dash-text-muted)' }}>
                    No values yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SettingsDropdowns;
