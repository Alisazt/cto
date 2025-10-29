# Firebase Authentication Setup Guide

This guide will walk you through setting up Firebase Authentication with Google OAuth for this Next.js application.

## Prerequisites

- A Google account
- Node.js 18+ installed
- Basic knowledge of Firebase Console

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter a project name (e.g., "my-nextjs-auth")
4. (Optional) Enable Google Analytics
5. Click **"Create project"**

## Step 2: Enable Google Authentication

1. In your Firebase project, navigate to **Authentication** in the left sidebar
2. Click **"Get started"** if you haven't enabled Authentication yet
3. Go to the **"Sign-in method"** tab
4. Click on **"Google"** in the providers list
5. Toggle the **"Enable"** switch
6. Enter a project support email
7. Click **"Save"**

## Step 3: Get Firebase Web App Credentials

1. In Firebase Console, click the **gear icon** ⚙️ next to "Project Overview"
2. Select **"Project settings"**
3. Scroll down to the **"Your apps"** section
4. Click the **"</>** (Web)" icon to add a web app
5. Enter an app nickname (e.g., "Next.js Web App")
6. (Optional) Check "Also set up Firebase Hosting"
7. Click **"Register app"**
8. Copy the Firebase configuration object - you'll need these values:
   ```javascript
   {
     apiKey: "...",
     authDomain: "...",
     projectId: "...",
     storageBucket: "...",
     messagingSenderId: "...",
     appId: "..."
   }
   ```

## Step 4: Generate Service Account Key (Admin SDK)

1. In Firebase Console, go to **Project settings** (gear icon)
2. Navigate to the **"Service accounts"** tab
3. Click **"Generate new private key"**
4. Confirm by clicking **"Generate key"**
5. A JSON file will download - **keep this file secure!**
6. The JSON file contains:
   ```json
   {
     "type": "service_account",
     "project_id": "...",
     "private_key_id": "...",
     "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
     "client_email": "firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com",
     ...
   }
   ```

## Step 5: Configure Environment Variables

1. Create a `.env` file in the project root:
   ```bash
   cp .env.example .env
   ```

2. Fill in the values from Step 3 (Web App credentials):
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key-from-step-3
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
   ```

3. Fill in the Admin SDK values from Step 4 (Service Account JSON):
   ```env
   FIREBASE_PROJECT_ID=your-project-id
   FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour-Private-Key-Here\n-----END PRIVATE KEY-----\n"
   ```

   **Important**: 
   - Keep the private key in quotes
   - Keep the `\n` characters in the private key exactly as they are
   - The entire private key should be on one line in the .env file

4. (Optional) Customize session settings:
   ```env
   SESSION_COOKIE_NAME=__session
   SESSION_COOKIE_MAX_AGE=1209600  # 14 days in seconds
   ```

## Step 6: Install Dependencies and Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Step 7: Test Authentication

1. Navigate to [http://localhost:3000/login](http://localhost:3000/login)
2. Click **"Continue with Google"**
3. Sign in with your Google account
4. You should be redirected to the dashboard at `/dashboard`
5. Your user information should be displayed

## Authorized Domains (Production)

When deploying to production, you need to add your domain to Firebase's authorized domains:

1. Go to Firebase Console > Authentication > Settings
2. Scroll to **"Authorized domains"**
3. Click **"Add domain"**
4. Enter your production domain (e.g., `myapp.com`)
5. Click **"Add"**

## Troubleshooting

### "Firebase: Error (auth/unauthorized-domain)"
- Add your domain to authorized domains in Firebase Console (see above)
- For localhost, make sure `localhost` is in the authorized domains list

### "Firebase: Error (auth/invalid-api-key)"
- Check that your `NEXT_PUBLIC_FIREBASE_API_KEY` is correct
- Ensure the environment variable is properly set and the app is restarted

### "Error verifying token" or "Invalid token"
- Check that your Firebase Admin credentials are correct
- Ensure the private key is properly formatted with `\n` characters
- Make sure the service account has proper permissions

### Session not persisting
- Check that cookies are enabled in your browser
- Verify that the `SESSION_COOKIE_NAME` is consistent
- In production, ensure your domain supports cookies

### Build errors
- Make sure all environment variables are properly set
- Run `npm run build` to check for TypeScript or build errors
- Clear `.next` directory and rebuild: `rm -rf .next && npm run build`

## Security Best Practices

1. **Never commit `.env` files** to version control
2. **Keep service account keys secure** - don't share them publicly
3. **Use HTTPS in production** - required for secure cookies
4. **Rotate service account keys** periodically
5. **Review Firebase Security Rules** for any database/storage usage
6. **Enable Firebase App Check** for additional security (optional)
7. **Monitor Firebase Auth usage** in the Firebase Console

## Next Steps

- Customize the login and dashboard pages
- Add email/password authentication
- Implement password reset functionality
- Add user profile management
- Integrate Firebase Firestore for user data
- Add role-based access control (RBAC)
- Implement social login with other providers (Facebook, Twitter, etc.)

## Resources

- [Firebase Authentication Documentation](https://firebase.google.com/docs/auth)
- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)
- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)
