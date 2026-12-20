import React from 'react';
import { ArrowLeft } from 'lucide-react';
import Brand from '../../components/blog/Brand';
import Cover from '../../components/blog/Cover';

export default function Article({ post, onBack }) {
  return (
    <div className="article-page">
      <header className="site-header"><div className="site-header-inner"><Brand /><button className="back-link" onClick={onBack}><ArrowLeft size={15} /> BACK TO JOURNAL</button></div></header>
      <main className="article-main">
        <div className="eyebrow"><span className="eyebrow-line" /> {post.category} &nbsp;·&nbsp; {post.date}</div>
        <h1>{post.title}</h1><p className="article-deck">{post.excerpt}</p>
        <div className="article-byline">BY THE EDITOR <span>·</span> {post.read} MIN READ</div>
        <Cover post={post} className="article-cover" />
        <div className="article-body">{post.body.split('\n').filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
        <aside className="article-care-note"><strong>A note on your care</strong><p>Homeopathy has not been shown to reliably treat health conditions. Use evidence based medical care when needed, and speak with a qualified health professional before changing treatment.</p></aside>
        <div className="article-end">✳</div><button className="back-link article-back" onClick={onBack}><ArrowLeft size={15} /> BACK TO ALL STORIES</button>
      </main>
      <footer className="site-footer"><Brand /><span>Thoughtful reading for your wellbeing. © 2025</span></footer>
    </div>
  );
}
