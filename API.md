# API Documentation

This document describes the API routes and hooks available in the Firebase Authentication Next.js application.

## API Routes

### POST /api/auth/verify

Verifies a Firebase ID token on the server side.

**Request:**
```typescript
POST /api/auth/verify
Content-Type: application/json

{
  "token": "firebase-id-token-string"
}
```

**Success Response (200):**
```json
{
  "uid": "user-unique-id",
  "email": "user@example.com",
  "verified": true
}
```

**Error Responses:**

400 Bad Request (Missing token):
```json
{
  "error": "Token is required"
}
```

401 Unauthorized (Invalid token):
```json
{
  "error": "Invalid token",
  "verified": false
}
```

**Example Usage:**
```typescript
const response = await fetch('/api/auth/verify', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ token: idToken }),
});

const data = await response.json();
console.log(data.uid, data.email);
```

---

### POST /api/auth/session

Creates a session cookie from a Firebase ID token. This establishes a server-side session.

**Request:**
```typescript
POST /api/auth/session
Content-Type: application/json

{
  "idToken": "firebase-id-token-string"
}
```

**Success Response (200):**
```json
{
  "status": "success"
}
```

**Error Responses:**

400 Bad Request (Missing token):
```json
{
  "error": "ID token is required"
}
```

401 Unauthorized (Invalid token or stale sign-in):
```json
{
  "error": "Recent sign-in required"
}
```

or

```json
{
  "error": "Failed to create session"
}
```

**Example Usage:**
```typescript
const user = await signInWithPopup(auth, googleProvider);
const idToken = await user.user.getIdToken();

const response = await fetch('/api/auth/session', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ idToken }),
});

if (response.ok) {
  // Session cookie is now set
  router.push('/dashboard');
}
```

**Notes:**
- The session cookie is HttpOnly for security
- Cookie name defaults to `__session` (configurable via env)
- Maximum age is 14 days by default (configurable via env)
- The user must have signed in within the last 5 minutes

---

### DELETE /api/auth/session

Deletes the session cookie, effectively signing the user out on the server side.

**Request:**
```typescript
DELETE /api/auth/session
```

**Success Response (200):**
```json
{
  "status": "success"
}
```

**Example Usage:**
```typescript
await fetch('/api/auth/session', {
  method: 'DELETE',
});

// Optionally also sign out from Firebase client
await signOut(auth);
router.push('/login');
```

---

## React Hooks

### useAuth()

Returns the current authentication state and related methods.

**Returns:**
```typescript
{
  user: User | null;           // Firebase User object or null
  loading: boolean;             // True while checking auth state
  signOut: () => Promise<void>; // Function to sign out the user
}
```

**Usage:**
```typescript
import { useAuth } from '@/components/AuthProvider';

function MyComponent() {
  const { user, loading, signOut } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <div>Not authenticated</div>;
  }

  return (
    <div>
      <p>Welcome, {user.displayName}!</p>
      <p>Email: {user.email}</p>
      <button onClick={signOut}>Sign Out</button>
    </div>
  );
}
```

**User Object Properties:**
```typescript
interface User {
  uid: string;                    // Unique user ID
  email: string | null;           // User email
  displayName: string | null;     // Display name from provider
  photoURL: string | null;        // Profile photo URL
  emailVerified: boolean;         // Email verification status
  phoneNumber: string | null;     // Phone number (if available)
  providerData: UserInfo[];       // Array of linked providers
  metadata: {
    creationTime?: string;        // Account creation time
    lastSignInTime?: string;      // Last sign-in time
  };
}
```

---

## Components

### AuthProvider

Provides authentication context to the entire application.

**Usage:**
```typescript
// In app/layout.tsx
import { AuthProvider } from '@/components/AuthProvider';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
```

**Features:**
- Listens to Firebase auth state changes
- Automatically manages session cookies
- Provides global auth state via Context API

---

### ProtectedRoute

A guard component that redirects unauthenticated users to the login page.

**Props:**
```typescript
interface ProtectedRouteProps {
  children: React.ReactNode;
}
```

**Usage:**
```typescript
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div>Protected content here</div>
    </ProtectedRoute>
  );
}
```

**Features:**
- Shows loading spinner while checking auth
- Redirects to `/login` if user is not authenticated
- Preserves the children if user is authenticated

---

## Middleware

The application includes Next.js middleware for server-side route protection.

**Configuration:**
```typescript
// middleware.ts
export const config = {
  matcher: [
    '/dashboard/:path*',  // Protect all dashboard routes
    '/login',             // Redirect if already logged in
  ],
};
```

**Behavior:**
- **Protected routes** (e.g., `/dashboard`): Redirects to `/login` if no session cookie exists
- **Login page**: Redirects to `/dashboard` (or redirect param) if session cookie exists
- Runs on the Edge Runtime for fast response times

**Adding more protected routes:**
```typescript
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/admin/:path*',      // Add new protected route
    '/profile/:path*',    // Add another protected route
    '/login',
  ],
};
```

---

## Authentication Flow

### Sign-In Flow

1. User clicks "Continue with Google" on `/login`
2. `signInWithPopup()` opens Google OAuth popup
3. User authenticates with Google
4. Firebase returns a User object and ID token
5. Client sends ID token to `/api/auth/session`
6. Server verifies token and creates session cookie
7. User is redirected to protected route

```typescript
// Simplified sign-in flow
const handleSignIn = async () => {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  const idToken = await result.user.getIdToken();
  
  await fetch('/api/auth/session', {
    method: 'POST',
    body: JSON.stringify({ idToken }),
  });
  
  router.push('/dashboard');
};
```

### Sign-Out Flow

1. User clicks "Sign Out" button
2. Client calls `/api/auth/session` DELETE endpoint
3. Server deletes session cookie
4. Client calls Firebase `signOut()`
5. User is redirected to login page

```typescript
// Simplified sign-out flow
const handleSignOut = async () => {
  await fetch('/api/auth/session', {
    method: 'DELETE',
  });
  
  await signOut(auth);
  router.push('/login');
};
```

---

## Cookie Management

### Client-Side Utilities

**Set Auth Cookie:**
```typescript
import { setAuthCookie } from '@/lib/auth-cookies';

setAuthCookie(token);
```

**Get Auth Cookie:**
```typescript
import { getAuthCookie } from '@/lib/auth-cookies';

const token = getAuthCookie();
```

**Remove Auth Cookie:**
```typescript
import { removeAuthCookie } from '@/lib/auth-cookies';

removeAuthCookie();
```

### Cookie Configuration

Cookies are configured with the following settings:

```typescript
{
  expires: 14 days (default),
  secure: true (in production),
  sameSite: 'lax',
  path: '/',
  httpOnly: true (server-side only)
}
```

---

## Firebase SDK Initialization

### Client SDK

```typescript
// lib/firebase-client.ts
import { auth } from '@/lib/firebase-client';

// The auth instance is available throughout the app
// Only initializes in the browser (typeof window !== 'undefined')
```

### Admin SDK

```typescript
// lib/firebase-admin.ts
import { getAdminAuth } from '@/lib/firebase-admin';

// Use in API routes only
export async function POST(request: NextRequest) {
  const adminAuth = getAdminAuth();
  const decodedToken = await adminAuth.verifyIdToken(token);
}
```

**Note:** The admin SDK uses lazy initialization to avoid build-time errors.

---

## Environment Variables

### Client-Side (Public)

These are prefixed with `NEXT_PUBLIC_` and are safe to expose to the browser:

```env
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
```

### Server-Side (Private)

These are only available on the server and should never be exposed:

```env
FIREBASE_PROJECT_ID
FIREBASE_CLIENT_EMAIL
FIREBASE_PRIVATE_KEY
```

### Session Configuration

```env
SESSION_COOKIE_NAME=__session
SESSION_COOKIE_MAX_AGE=1209600  # 14 days in seconds
```

---

## Error Handling

### Common Firebase Auth Errors

| Error Code | Description | Solution |
|------------|-------------|----------|
| `auth/invalid-api-key` | Invalid API key | Check `NEXT_PUBLIC_FIREBASE_API_KEY` |
| `auth/unauthorized-domain` | Domain not authorized | Add domain to Firebase Console |
| `auth/popup-blocked` | Popup blocked by browser | Inform user to allow popups |
| `auth/popup-closed-by-user` | User closed popup | Allow user to retry |
| `auth/network-request-failed` | Network error | Check internet connection |

### Error Handling Example

```typescript
try {
  await signInWithPopup(auth, provider);
} catch (error: any) {
  if (error.code === 'auth/popup-blocked') {
    alert('Please allow popups for this site');
  } else if (error.code === 'auth/popup-closed-by-user') {
    // User cancelled, no action needed
  } else {
    console.error('Sign-in error:', error);
  }
}
```

---

## TypeScript Types

### Auth Context Type

```typescript
interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}
```

### API Response Types

```typescript
// Verify Token Response
interface VerifyTokenResponse {
  uid: string;
  email: string | null;
  verified: boolean;
}

// Session Response
interface SessionResponse {
  status: 'success' | 'error';
  error?: string;
}
```

---

## Advanced Usage

### Server-Side Token Verification in API Routes

```typescript
import { getAdminAuth } from '@/lib/firebase-admin';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  const cookieStore = cookies();
  const sessionCookie = cookieStore.get('__session')?.value;

  if (!sessionCookie) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const adminAuth = getAdminAuth();
    const decodedToken = await adminAuth.verifySessionCookie(sessionCookie);
    
    // User is authenticated, proceed with request
    return NextResponse.json({ user: decodedToken });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid session' }, { status: 401 });
  }
}
```

### Custom Claims

```typescript
// Set custom claims (server-side only)
const adminAuth = getAdminAuth();
await adminAuth.setCustomUserClaims(uid, { role: 'admin' });

// Read custom claims (client-side)
const { user } = useAuth();
if (user) {
  const idTokenResult = await user.getIdTokenResult();
  const role = idTokenResult.claims.role;
}
```
