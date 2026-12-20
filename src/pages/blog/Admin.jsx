import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, FileText, Globe2, LayoutDashboard, LogOut, MoreHorizontal, Plus, Search, Settings2, Sparkles, Trash2 } from 'lucide-react';
import Brand from '../../components/blog/Brand';

export default function Admin({ posts, user, onSignOut, onEdit, onNew, onDelete, onRead }) {
  const [tab, setTab] = useState('All stories');
  const [search, setSearch] = useState('');
  const [menu, setMenu] = useState(false);
  const [toast, setToast] = useState('');
  const rows = posts.filter(post => (tab === 'All stories' || post.status === tab) && `${post.title} ${post.category}`.toLowerCase().includes(search.toLowerCase()));
  const note = text => { setToast(text); setTimeout(() => setToast(''), 2400); };
  const countFor = status => status === 'All stories' ? posts.length : posts.filter(post => post.status === status).length;

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar"><Brand /><div className="workspace-label">WORKSPACE</div><button className="sidebar-item selected"><LayoutDashboard size={16} /> Overview</button><button className="sidebar-item" onClick={() => setTab('All stories')}><FileText size={16} /> Stories <span>{posts.length}</span></button><a className="sidebar-item" href="#/"><Globe2 size={16} /> View live site <ArrowUpRight className="side-arrow" size={14} /></a><div className="sidebar-bottom"><button className="sidebar-item"><Settings2 size={16} /> Settings</button><div className="admin-profile"><div className="avatar">{user?.name?.[0]?.toUpperCase() || 'E'}</div><div><strong>{user?.name || 'Editor'}</strong><span>Administrator</span></div><MoreHorizontal size={18} /></div></div></aside>
      <div className="admin-main">
        <header className="admin-topbar"><div className="breadcrumbs">Workspace <span>/</span> Overview</div><div className="topbar-actions"><a href="#/" className="live-indicator"><span /> LIVE SITE <ArrowUpRight size={12} /></a><button className="avatar avatar-small" onClick={() => setMenu(!menu)}>{user?.name?.[0]?.toUpperCase() || 'E'}</button>{menu && <div className="profile-menu"><strong>{user?.name || 'Editor'}</strong><span>{user?.email}</span><button onClick={onSignOut}><LogOut size={14} /> Sign out</button></div>}</div></header>
        <main className="dashboard-content">
          <div className="dashboard-title"><div><div className="eyebrow"><span className="eyebrow-line" /> YOUR SPACE, AT A GLANCE</div><h1>Good morning, <em>{user?.name || 'Editor'}.</em></h1><p>Here’s what’s happening with your journal.</p></div><button className="primary-button" onClick={onNew}><Plus size={16} /> Write a story</button></div>
          <div className="stats-row"><div className="stat-card"><div><span>TOTAL STORIES</span><FileText size={16} /></div><strong>{String(posts.length).padStart(2, '0')}</strong><small><span>↗ {countFor('Published')}</span> published</small></div><div className="stat-card"><div><span>LIVE NOW</span><Globe2 size={16} /></div><strong>{String(countFor('Published')).padStart(2, '0')}</strong><small><i /> Your journal is public</small></div><div className="stat-card"><div><span>IN DRAFTS</span><FileText size={16} /></div><strong>{String(countFor('Draft')).padStart(2, '0')}</strong><small>Stories in progress</small></div></div>
          <section className="stories-panel"><div className="panel-heading"><div><h2>Your stories</h2><p>Manage, edit and publish your writing.</p></div><button className="text-button" onClick={() => { setTab('All stories'); setSearch(''); }}>View all <ArrowRight size={14} /></button></div>
            <div className="table-tools"><div className="admin-tabs">{['All stories', 'Published', 'Draft'].map(item => <button key={item} className={tab === item ? 'admin-tab-active' : ''} onClick={() => setTab(item)}>{item}<span>{countFor(item)}</span></button>)}</div><label className="admin-search"><Search size={14} /><input placeholder="Search stories" value={search} onChange={event => setSearch(event.target.value)} /></label></div>
            <div className="table-scroll"><table><thead><tr><th>STORY</th><th>STATUS</th><th>DATE</th><th>READ TIME</th><th /></tr></thead><tbody>{rows.map(post => <tr key={post.id}><td><div className="story-cell"><div className={`table-thumb ${post.color}`} style={{ backgroundImage: `url(https://images.unsplash.com/${post.image}?auto=format&fit=crop&w=100&q=70)` }} /><div><strong>{post.title}</strong><span>{post.category}</span></div></div></td><td><span className={`status status-${post.status.toLowerCase()}`}><i />{post.status}</span></td><td className="date-cell">{post.date}</td><td className="read-cell">{post.read} min</td><td><div className="row-actions"><button title="Read live" onClick={() => onRead(post)}><ArrowUpRight size={15} /></button><button title="Edit" onClick={() => onEdit(post)}><Settings2 size={15} /></button><button title="Delete" onClick={() => onDelete(post)}><Trash2 size={15} /></button></div></td></tr>)}</tbody></table>{!rows.length && <div className="table-empty">No stories here yet.</div>}</div>
            <div className="table-foot"><span>Showing {rows.length} of {posts.length} stories</span><span>LAST UPDATED JUST NOW <span className="updated-dot" /></span></div>
          </section>
          <div className="admin-footnote"><Sparkles size={14} /> YOUR WORDS, OUT IN THE WORLD. <a href="#/">VISIT YOUR JOURNAL <ArrowUpRight size={12} /></a></div>
        </main>
      </div>
      {toast && <div className="toast"><Check size={16} />{toast}</div>}
    </div>
  );
}
