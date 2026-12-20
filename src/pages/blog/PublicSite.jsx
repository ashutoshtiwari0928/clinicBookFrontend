import React from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, Search, Leaf } from 'lucide-react';
import Brand from '../../components/blog/Brand';
import Cover from '../../components/blog/Cover';

export default function PublicSite({ posts, allPosts, query, setQuery, category, setCategory, user, onSignOut, onRead }) {
  const categories = ['All stories', 'Getting started', 'Whole-person care', 'Evidence & wellness', 'Living well'];

  return (
    <div className="public-site">
      <header className="site-header"><div className="site-header-inner">
        <Brand />
        <nav className="public-nav">
          <a className="nav-active" href="#/">Journal</a>
          <a href="#about">Our approach</a>
          {user?.role === 'admin' && <a href="#/admin">Write <ArrowUpRight size={14} /></a>}
          {user ? <button className="account-link" onClick={onSignOut}>Sign out <ArrowUpRight size={14} /></button> : <a className="nav-subscribe" href="#/auth">Sign in <ArrowUpRight size={14} /></a>}
          <a href="mailto:hello@homeopathicheal.com">Contact <ArrowUpRight size={14} /></a>
        </nav>
        <a className="mobile-admin" href={user?.role === 'admin' ? '#/admin' : '#/auth'}>{user ? (user.role === 'admin' ? 'Admin' : 'Account') : 'Sign in'} <ArrowRight size={14} /></a>
      </div></header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> A CLEARER LOOK AT COMPLEMENTARY CARE</div>
            <h1>Wellness, with<br />room for <em>questions.</em></h1>
            <p>Thoughtful guides to homeopathy, whole-person wellbeing, and making informed choices about your health.</p>
            <a href="#stories" className="hero-link">Explore the journal <ArrowDown size={15} /></a>
          </div>
          <div className="hero-visual"><div className="hero-photo" /><div className="hero-photo-caption"><span>HOMEOPATHIC HEAL · YOUR WELLNESS JOURNAL</span><span>CARE WITH CURIOSITY</span></div><div className="hero-stamp">A MORE<br /><strong>INFORMED</strong><br />WELLNESS</div><div className="hero-dot-grid" /></div>
          <div className="hero-side-note">PRACTICAL GUIDANCE &nbsp;·&nbsp; THOUGHTFUL PERSPECTIVES</div>
        </section>

        <section className="manifesto" id="about"><div className="manifesto-label"><span className="mini-sun">✳</span> OUR APPROACH</div><p>Explore complementary care with curiosity,<br />and make choices grounded in <em>good information.</em></p><span className="manifesto-sign">Wellbeing begins with an informed conversation.</span></section>

        <section className="stories-section" id="stories">
          <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> THE HOMEOPATHIC HEAL JOURNAL</div><h2>Ideas for <em>wellbeing.</em></h2></div><span className="story-count">{String(allPosts.length).padStart(2, '0')} ARTICLES</span></div>
          <div className="filter-row"><div className="category-tabs">{categories.map(item => <button key={item} onClick={() => setCategory(item)} className={category === item ? 'category-active' : ''}>{item}</button>)}</div><label className="search-box"><Search size={14} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search articles" /><span>⌘ K</span></label></div>
          {posts.length ? <div className="story-grid">{posts.map((post, index) => <article key={post.id} className={`story-card ${index === 0 ? 'story-featured' : ''}`} onClick={() => onRead(post)}><div className="story-image"><Cover post={post} /><span className="read-arrow"><ArrowUpRight size={17} /></span></div><div className="story-meta"><span>{post.category}</span><span>{post.date}</span></div><h3>{post.title}</h3><p>{post.excerpt}</p><div className="story-footer"><span><Clock3 size={13} /> {post.read} MIN READ</span><span className="story-number">{String(index + 1).padStart(2, '0')}</span></div></article>)}</div> : <div className="empty-stories"><Search size={20} /><h3>No articles found</h3><p>Try another search or browse all topics.</p><button onClick={() => { setQuery(''); setCategory('All stories'); }}>Clear filters</button></div>}
        </section>

        <section className="newsletter"><div className="newsletter-mark"><Leaf size={34} strokeWidth={1.4} /></div><div><span className="eyebrow">CARE THAT STARTS WITH A CONVERSATION</span><h2>Make space for <em>better questions.</em></h2><p>Explore reliable information and talk through your options with a qualified health professional.</p></div><a className="newsletter-link" href="mailto:hello@homeopathicheal.com?subject=Homeopathic%20Heal%20journal">Get in touch <ArrowUpRight size={16} /></a><span className="newsletter-note">INFORMED WELLNESS, ALWAYS</span></section>
      </main>

      <footer className="site-footer"><Brand /><span>Thoughtful reading for your wellbeing. © 2025</span><div><a href="mailto:hello@homeopathicheal.com">CONTACT</a><a href="#/admin">ADMIN</a></div></footer>
    </div>
  );
}
