import React, { createContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

const USERS_KEY = 'users';

const initialState = {
  user: null,
  token: null,
  loading: true,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'RESTORE':
      return {
        ...state,
        user: action.user,
        token: action.token,
        loading: false,
      };
    case 'LOGIN':
      return {
        ...state,
        user: action.user,
        token: action.token,
        loading: false,
        error: null,
      };
    case 'SIGNUP':
      return {
        ...state,
        user: action.user,
        token: action.token,
        loading: false,
        error: null,
      };
    case 'LOGOUT':
      return { ...state, user: null, token: null, loading: false };
    case 'ERROR':
      return { ...state, error: action.error, loading: false };
    default:
      return state;
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Restore user session on app start
  useEffect(() => {
    (async () => {
      try {
        const rawUser = await AsyncStorage.getItem('auth_user');
        const rawToken = await AsyncStorage.getItem('auth_token');
        const user = rawUser ? JSON.parse(rawUser) : null;
        dispatch({ type: 'RESTORE', user, token: rawToken });
      } catch (e) {
        dispatch({ type: 'RESTORE', user: null, token: null });
      }
    })();
  }, []);

  // Login
  const login = async ({ email, password }) => {
    try {
      const usersRaw = await AsyncStorage.getItem(USERS_KEY);
      const users = usersRaw ? JSON.parse(usersRaw) : [];

      const match = users.find(
        u =>
          u.email.toLowerCase() === email.toLowerCase() &&
          u.password === password
      );

      if (!match) {
        dispatch({ type: 'ERROR', error: 'Incorrect credentials' });
        return { ok: false, error: 'Incorrect credentials' };
      }

      const token = 'demo-token-' + Date.now();
      await AsyncStorage.setItem(
        'auth_user',
        JSON.stringify({ name: match.name, email: match.email })
      );
      await AsyncStorage.setItem('auth_token', token);

      dispatch({
        type: 'LOGIN',
        user: { name: match.name, email: match.email },
        token,
      });

      return { ok: true };
    } catch (e) {
      dispatch({ type: 'ERROR', error: 'Login failed' });
      return { ok: false, error: e.message };
    }
  };

  // Signup
  const signup = async ({ name, email, password }) => {
    try {
      const usersRaw = await AsyncStorage.getItem(USERS_KEY);
      const users = usersRaw ? JSON.parse(usersRaw) : [];

      const exists = users.find(
        u => u.email.toLowerCase() === email.toLowerCase()
      );
      if (exists) {
        return { ok: false, error: 'User already exists' };
      }

      const newUser = { name, email, password };
      users.push(newUser);
      await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));

      const token = 'demo-token-' + Date.now();
      await AsyncStorage.setItem('auth_user', JSON.stringify({ name, email }));
      await AsyncStorage.setItem('auth_token', token);

      dispatch({ type: 'SIGNUP', user: { name, email }, token });

      return { ok: true };
    } catch (e) {
      dispatch({ type: 'ERROR', error: 'Signup failed' });
      return { ok: false, error: e.message };
    }
  };

  // Logout
  const logout = async () => {
    await AsyncStorage.removeItem('auth_user');
    await AsyncStorage.removeItem('auth_token');
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
