window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBUOsgDQmsblspvZPbf8WzzycV9OYcHQEA",
  authDomain: "academic-portal-10b63.firebaseapp.com",
  projectId: "academic-portal-10b63",
  storageBucket: "academic-portal-10b63.firebasestorage.app",
  messagingSenderId: "11751376558",
  appId: "1:11751376558:web:660d16c34ba5b60290cf3f",
  measurementId: "G-J98HL0YFZN"
};

if (typeof firebase !== 'undefined' && !firebase.apps.length) {
  firebase.initializeApp(window.FIREBASE_CONFIG);
}

window.getDivisionScopeForEmail = function (email) {
  return String(email || '').trim().toLowerCase() === 'tirthsanyaja007@gmail.com' ? '6A' : 'B';
};

window.getPortalRoleForEmail = function (email) {
  return String(email || '').trim().toLowerCase() === 'tirthsanyaja007@gmail.com' ? 'user' : 'admin';
};
