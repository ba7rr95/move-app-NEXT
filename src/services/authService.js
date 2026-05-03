const USERS_KEY = 'movieverseUsers';
const TOKEN_KEY = 'movieverseToken';
const USER_KEY = 'movieverseUser';

const createMockToken = (user) => {
  const payload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    exp: Date.now() + 1000 * 60 * 60 * 24,
  };
  return `mock-jwt.${btoa(JSON.stringify(payload))}.signature`;
};

const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const saveSession = (user) => {
  const token = createMockToken(user);
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return { token, user };
};

const stripPassword = (user) => {
  const safeUser = { ...user };
  delete safeUser.password;
  return safeUser;
};

export const authService = {
  async register({ name, email, password }) {
    const users = getUsers();
    const normalizedEmail = email.trim().toLowerCase();

    if (users.some((user) => user.email === normalizedEmail)) {
      throw new Error('accountExists');
    }

    const user = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      password,
    };

    saveUsers([...users, user]);
    return saveSession(stripPassword(user));
  },

  async login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const user = getUsers().find((candidate) => candidate.email === normalizedEmail);

    if (!user || user.password !== password) {
      throw new Error('invalidLogin');
    }

    return saveSession(stripPassword(user));
  },

  getCurrentUser() {
    const token = localStorage.getItem(TOKEN_KEY);
    const user = localStorage.getItem(USER_KEY);
    return token && user ? JSON.parse(user) : null;
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
};
