import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyC-qJXiEAe9ImYFxt-375MbWYUE0PJCgys',
  authDomain: 'xyang-library.firebaseapp.com',
  projectId: 'xyang-library',
  storageBucket: 'xyang-library.firebasestorage.app',
  messagingSenderId: '483836349112',
  appId: '1:483836349112:web:3f1de07a0025e9d2a2c24d'
}

initializeApp(firebaseConfig)

const db = getFirestore()

export default db