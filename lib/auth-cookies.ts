import Cookies from 'js-cookie';

const SESSION_COOKIE_NAME = process.env.SESSION_COOKIE_NAME || '__session';

export const setAuthCookie = (token: string) => {
  const maxAge = parseInt(process.env.SESSION_COOKIE_MAX_AGE || '1209600', 10);
  const expires = maxAge / (24 * 60 * 60);
  
  Cookies.set(SESSION_COOKIE_NAME, token, {
    expires,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  });
};

export const getAuthCookie = (): string | undefined => {
  return Cookies.get(SESSION_COOKIE_NAME);
};

export const removeAuthCookie = () => {
  Cookies.remove(SESSION_COOKIE_NAME, { path: '/' });
};
