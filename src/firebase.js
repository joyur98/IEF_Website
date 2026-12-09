import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyAGOr4IIsipwWWSS1O1kvKwhOwt7IV1OWs',
  authDomain: 'ief-website-8fe15.firebaseapp.com',
  projectId: 'ief-website-8fe15',
  storageBucket: 'ief-website-8fe15.firebasestorage.app',
  messagingSenderId: '656233997347',
  appId: '1:656233997347:web:0199aad2ddfdf95255fd96',
  measurementId: 'G-SV04CCHS04',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
export const db = getFirestore(app)
