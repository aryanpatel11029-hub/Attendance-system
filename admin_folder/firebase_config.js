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
  const e = String(email || '').trim().toLowerCase();
  if (e === 'tirthsanyaja007@gmail.com') return '6A';
  if (e === 'rathorsumit501@gmail.com') return '6F';
  return 'B';
};

window.getPortalRoleForEmail = function (email) {
  const e = String(email || '').trim().toLowerCase();
  return (e === 'tirthsanyaja007@gmail.com' || e === 'rathorsumit501@gmail.com') ? 'user' : 'admin';
};
