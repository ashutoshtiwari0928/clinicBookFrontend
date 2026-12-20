import React, { useEffect, useMemo, useState } from 'react';
import Admin from './pages/blog/Admin';
import AuthPage from './pages/blog/AuthPage';
import Article from './pages/blog/Article';
import Editor from './pages/blog/Editor';
import PublicSite from './pages/blog/PublicSite';
import { getSession, signIn as authenticate, signOut as clearSession, signUp as createAccount } from './data/auth';
import { loadPosts, prettyDate, savePosts } from './data/posts';
import './styles/index.css';

export default function App() {
  const [posts, setPosts] = useState(loadPosts);
  const [route, setRoute] = useState(location.hash.replace('#', '') || '/');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All stories');
  const [selected, setSelected] = useState(null);
  const [editor, setEditor] = useState(null);
  const [user, setUser] = useState(getSession);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(location.hash.replace('#', '') || '/');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => savePosts(posts), [posts]);

  const published = posts.filter(post => post.status === 'Published');
  const filtered = useMemo(
    () => published.filter(post =>
      (category === 'All stories' || post.category.toLowerCase() === category.toLowerCase()) &&
      `${post.title} ${post.excerpt} ${post.category}`.toLowerCase().includes(query.toLowerCase()),
    ),
    [published, category, query],
  );

  const savePost = data => {
    const post = {
      ...data,
      id: data.id || Date.now(),
      read: Math.max(1, Math.ceil((data.body || '').split(/\s+/).length / 210)),
      date: data.status === 'Published'
        ? prettyDate(new Date().toISOString().slice(0, 10))
        : (data.date || 'Not published'),
    };
    setPosts(current => data.id
      ? current.map(item => item.id === data.id ? post : item)
      : [post, ...current]);
    setEditor(null);
  };

  const handleSignIn = credentials => {
    setUser(authenticate(credentials));
    location.hash = '/';
  };

  const handleSignUp = details => {
    setUser(createAccount(details));
    location.hash = details.role === 'admin' ? '/admin' : '/';
  };

  const handleSignOut = () => {
    clearSession();
    setUser(null);
    setEditor(null);
    location.hash = '/';
  };

  if (route === '/auth') {
    return <AuthPage onSignIn={handleSignIn} onSignUp={handleSignUp} onGuest={() => { location.hash = '/'; }} />;
  }

  if (route.startsWith('/admin')) {
    if (!user || user.role !== 'admin') {
      return <AuthPage onSignIn={handleSignIn} onSignUp={handleSignUp} onGuest={() => { location.hash = '/'; }} />;
    }
    return <>
      <Admin
        posts={posts}
        user={user}
        onSignOut={handleSignOut}
        onEdit={post => setEditor(post)}
        onNew={() => setEditor({})}
        onDelete={post => setPosts(current => current.filter(item => item.id !== post.id))}
        onRead={post => { setSelected(post); location.hash = `/story/${post.id}`; }}
      />
      {editor && <Editor post={editor} onClose={() => setEditor(null)} onSave={savePost} />}
    </>;
  }

  if (selected && route.startsWith('/story/')) {
    return <Article post={selected} onBack={() => { setSelected(null); location.hash = '/'; }} />;
  }

  return <PublicSite
    posts={filtered}
    allPosts={published}
    query={query}
    setQuery={setQuery}
    category={category}
    setCategory={setCategory}
    user={user}
    onSignOut={handleSignOut}
    onRead={post => { setSelected(post); location.hash = `/story/${post.id}`; }}
  />;
}
