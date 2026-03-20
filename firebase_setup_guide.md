# Firebase Setup Guide

To finish the Firebase integration, you need to add the following configuration to your `.env.local` file and update the service worker with your credentials.

## 1. Environment Variables (`.env.local`)

Add these variables to your `.env.local` file. You can find these in the **Firebase Console** under **Project Settings > General > Your apps**.

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id

# For Cloud Messaging (FCM)
# Generate this in Firebase Console > Project Settings > Cloud Messaging > Web configuration > Web Push certificates
NEXT_PUBLIC_FIREBASE_VAPID_KEY=your_public_vapid_key
```

## 2. Service Worker Configuration

Open [firebase-messaging-sw.js](file:///d:/home-land/central-vn-estates-web/public/firebase-messaging-sw.js) and replace the placeholder `firebaseConfig` with your actual Firebase credentials.

> [!NOTE]
> Environment variables are NOT available inside the service worker file (`public/`), so you must hardcode the config there manually.

## 3. Usage Examples

### OAuth Login (Google/Facebook)

```tsx
import { useAuth } from "@/hooks/use-auth";

const { user, signInWithGoogle, logout } = useAuth();
// ...
<button onClick={signInWithGoogle}>Login with Google</button>;
```

### Cloud Messaging (FCM)

```tsx
import { useFCM } from "@/hooks/use-fcm";

const { token, notification } = useFCM();
// The hook automatically requests permissions and logs the token.
```
