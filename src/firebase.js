import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyBbtMbuD_JTgju1gXpZLV1g3cAZnl8IRvM',
  authDomain: 'teranga-market-sn.firebaseapp.com',
  projectId: 'teranga-market-sn',
  storageBucket: 'teranga-market-sn.firebasestorage.app',
  messagingSenderId: '917721174695',
  appId: '1:917721174695:web:6bc016e65148ad30138182'
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
