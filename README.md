# Firebase Authentication with Next.js

A complete Next.js 14 application with Firebase Authentication integration, featuring Google OAuth sign-in, protected routes, and session management.

## Features

- 🔐 **Firebase Authentication** - Complete integration with Firebase Auth
- 🌐 **Google OAuth** - Sign in with Google using popup authentication
- 🛡️ **Protected Routes** - Middleware and guard components for route protection
- 🍪 **Session Management** - Secure cookie-based session handling
- ⚡ **Next.js 14 App Router** - Modern Next.js with App Router architecture
- 🎨 **Tailwind CSS** - Beautiful, responsive UI design
- 📝 **TypeScript** - Full type safety throughout the application
- 🔄 **Auth Context** - Global authentication state management

## Project Structure

```
.
├── app/
│   ├── api/
│   │   └── auth/
│   │       ├── verify/
│   │       │   └── route.ts          # Token verification endpoint
│   │       └── session/
│   │           └── route.ts          # Session management endpoint
│   ├── dashboard/
│   │   └── page.tsx                  # Protected dashboard page
│   ├── login/
│   │   └── page.tsx                  # Login/onboarding page
│   ├── layout.tsx                    # Root layout with AuthProvider
│   ├── page.tsx                      # Home page
│   └── globals.css                   # Global styles
├── components/
│   ├── AuthProvider.tsx              # Authentication context provider
│   └── ProtectedRoute.tsx            # Client-side route guard component
├── lib/
│   ├── firebase-client.ts            # Firebase client SDK configuration
│   ├── firebase-admin.ts             # Firebase admin SDK configuration
│   └── auth-cookies.ts               # Cookie management utilities
├── middleware.ts                     # Server-side route protection
├── .env.example                      # Environment variables template
└── package.json                      # Dependencies and scripts
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Firebase project with Authentication enabled
- Google OAuth provider configured in Firebase Console

### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable Authentication:
   - Navigate to Authentication > Sign-in method
   - Enable Google as a sign-in provider
4. Get your Firebase configuration:
   - Go to Project Settings > General
   - Under "Your apps", add a web app if you haven't already
   - Copy the Firebase configuration values
5. Generate a service account key:
   - Go to Project Settings > Service accounts
   - Click "Generate new private key"
   - Save the JSON file securely

### 2. Environment Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Fill in your Firebase credentials:

```env
# Firebase Client Config (Public)
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id

# Firebase Admin Config (Private)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour-Private-Key-Here\n-----END PRIVATE KEY-----\n"

# Session Cookie Config
SESSION_COOKIE_NAME=__session
SESSION_COOKIE_MAX_AGE=1209600
```

### 3. Installation

Install dependencies:

```bash
npm install
```

### 4. Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production

```bash
npm run build
npm start
```

## Usage

### Authentication Flow

1. **Sign In**: Navigate to `/login` and click "Continue with Google"
2. **Google OAuth**: Complete the Google sign-in popup
3. **Session Creation**: Server creates a secure session cookie
4. **Protected Access**: Access protected routes like `/dashboard`
5. **Sign Out**: Click "Sign Out" to clear session and return to login

### Using the Auth Context

```tsx
'use client';

import { useAuth } from '@/components/AuthProvider';

export default function MyComponent() {
  const { user, loading, signOut } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Not authenticated</div>;

  return (
    <div>
      <p>Welcome, {user.displayName}!</p>
      <button onClick={signOut}>Sign Out</button>
    </div>
  );
}
```

### Protecting Routes

#### Option 1: Using Middleware (Server-side)

The middleware automatically protects routes defined in the matcher:

```typescript
// middleware.ts
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/admin/:path*',
  ],
};
```

#### Option 2: Using ProtectedRoute Component (Client-side)

```tsx
import { ProtectedRoute } from '@/components/ProtectedRoute';

export default function MyPage() {
  return (
    <ProtectedRoute>
      <div>Protected content here</div>
    </ProtectedRoute>
  );
}
```

### API Routes

#### Verify Token

```typescript
POST /api/auth/verify
Content-Type: application/json

{
  "token": "firebase-id-token"
}
```

#### Create Session

```typescript
POST /api/auth/session
Content-Type: application/json

{
  "idToken": "firebase-id-token"
}
```

#### Delete Session

```typescript
DELETE /api/auth/session
```

## Security Considerations

1. **Environment Variables**: Never commit `.env` files to version control
2. **Private Keys**: Keep Firebase Admin SDK private keys secure
3. **HTTPS**: Always use HTTPS in production
4. **Token Expiration**: Sessions expire after the configured max age
5. **HttpOnly Cookies**: Session cookies are HttpOnly to prevent XSS attacks
6. **CORS**: Configure appropriate CORS policies for production

## Customization

### Adding More OAuth Providers

Update `app/login/page.tsx` to include additional providers:

```typescript
import { signInWithPopup, FacebookAuthProvider } from 'firebase/auth';

const handleFacebookSignIn = async () => {
  const provider = new FacebookAuthProvider();
  await signInWithPopup(auth, provider);
};
```

### Customizing Session Duration

Update the `SESSION_COOKIE_MAX_AGE` environment variable (in seconds):

```env
SESSION_COOKIE_MAX_AGE=604800  # 1 week
```

### Adding Email/Password Auth

Extend the login page to support email/password authentication:

```typescript
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
```

## Troubleshooting

### "Firebase: Error (auth/unauthorized-domain)"

Add your domain to authorized domains in Firebase Console:
- Authentication > Settings > Authorized domains

### "Error creating session"

Ensure your Firebase Admin SDK credentials are correct and the service account has proper permissions.

### Session not persisting

Check that cookies are enabled in your browser and the `SESSION_COOKIE_NAME` is consistent across your application.

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
