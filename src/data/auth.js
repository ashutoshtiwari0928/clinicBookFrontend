const USERS_KEY = 'fieldnotes_users';
const SESSION_KEY = 'fieldnotes_session';

const readUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
};

const saveUsers = users => localStorage.setItem(USERS_KEY, JSON.stringify(users));

export const getSession = () => {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
};

export const signUp = ({ name, email, password, role }) => {
  const users = readUsers();
  const normalizedEmail = email.trim().toLowerCase();
  if (users.some(user => user.email === normalizedEmail)) {
    throw new Error('An account with this email already exists.');
  }

  const user = {
    id: Date.now(),
    name: name.trim(),
    email: normalizedEmail,
    password,
    role,
  };
  saveUsers([...users, user]);
  const session = { id: user.id, name: user.name, email: user.email, role: user.role };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
};

export const signIn = ({ email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const user = readUsers().find(item => item.email === normalizedEmail && item.password === password);
  if (!user) throw new Error('Email or password is incorrect.');
  const session = { id: user.id, name: user.name, email: user.email, role: user.role };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
};

export const signOut = () => localStorage.removeItem(SESSION_KEY);
