const admin = require('firebase-admin');

// Initialize Firebase Admin SDK
// You would ideally load credentials from env vars for production
// Here we set it up to accept env vars if they exist
if (process.env.FIREBASE_PRIVATE_KEY) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    }),
  });
} else if (process.env.FIREBASE_PROJECT_ID) {
  admin.initializeApp({ projectId: process.env.FIREBASE_PROJECT_ID });
} else {
  // Fallback for demo/dev if not provided - WARNING: Auth will fail without valid creds
  console.warn('Firebase Admin SDK not initialized with credentials. Secure routes will fail.');
  admin.initializeApp();
}

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized: No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    return res.status(403).json({ message: 'Unauthorized: Invalid token' });
  }
};

module.exports = { verifyToken };
