import React, { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Globe2, X } from 'lucide-react';
import Cover from '../../components/blog/Cover';

export default function Editor({ post, onClose, onSave }) {
  const [form, setForm] = useState({ title: '', category: 'Reflections', excerpt: '', body: '', image: 'photo-1470770841072-f978cf4d019e', color: 'peach', status: 'Draft', ...post });
  const [preview, setPreview] = useState(false);
  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));

  return (
    <div className="editor-overlay"><div className="editor-modal">
      <header className="editor-top"><button className="back-link" onClick={onClose}><X size={16} /> CLOSE</button><div><span className="editor-save-dot" /> {form.status === 'Published' ? 'Published' : 'All changes saved'}</div><button className="preview-button" onClick={() => setPreview(!preview)}><Globe2 size={14} />{preview ? 'Edit story' : 'Preview'}</button></header>
      {preview ? <div className="preview-area"><div className="eyebrow">{form.category.toUpperCase()} · PREVIEW</div><h1>{form.title || 'Your story title'}</h1><p>{form.excerpt || 'Your story introduction will appear here.'}</p><Cover post={form} /><div className="article-body">{(form.body || 'Your story will appear here.').split('\n').filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div></div> :
        <div className="editor-layout"><main className="editor-writing"><div className="editor-kicker">NEW STORY <span>·</span> UNTITLED</div><input className="title-input" placeholder="Your story title..." value={form.title} onChange={event => update('title', event.target.value)} /><textarea className="excerpt-input" placeholder="Write a short introduction..." value={form.excerpt} onChange={event => update('excerpt', event.target.value)} /><div className="editor-divider" /><div className="body-input-wrap"><span className="body-plus">+</span><textarea className="body-input" placeholder="Every good story starts somewhere..." value={form.body} onChange={event => update('body', event.target.value)} /></div></main>
          <aside className="editor-settings"><div className="settings-title">STORY DETAILS</div><label className="setting-label">CATEGORY<select value={form.category} onChange={event => update('category', event.target.value)}>{['Reflections', 'Living well', 'Journal', 'Culture'].map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={14} /></label><div className="setting-label">COVER IMAGE<div className="cover-setting" style={{ backgroundImage: `url(https://images.unsplash.com/${form.image}?auto=format&fit=crop&w=500&q=75)` }} /><button onClick={() => update('image', form.image === 'photo-1470770841072-f978cf4d019e' ? 'photo-1445116572660-236099ec97a0' : 'photo-1470770841072-f978cf4d019e')}><ArrowUpRight size={12} /> Change image</button></div><div className="setting-label">VISIBILITY<div className="visibility-setting"><Globe2 size={14} /><div><strong>Public</strong><span>Anyone can read this story</span></div><Check size={15} /></div></div><div className="editor-bottom"><button className="save-draft" onClick={() => onSave({ ...form, status: 'Draft' })}>Save draft</button><button className="primary-button" onClick={() => onSave({ ...form, status: 'Published' })}><Globe2 size={15} /> {form.status === 'Published' ? 'Update story' : 'Publish story'}</button></div></aside>
        </div>}
    </div></div>
  );
}
