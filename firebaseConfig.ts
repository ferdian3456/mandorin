import { getApp, getApps, initializeApp } from 'firebase/app';
import {
    getAuth,
    initializeAuth,
    getReactNativePersistence,
} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Optionally import the services that you want to use
// import {...} from 'firebase/auth';
// import {...} from 'firebase/database';
// import {...} from 'firebase/firestore';
// import {...} from 'firebase/functions';
// import {...} from 'firebase/storage';

// Initialize Firebase
const firebaseConfig = {
    apiKey: 'AIzaSyABV8wwhR1SIJdwULptqux4v25v-bCoj_8',
    authDomain: 'mandorin-b6dd3.firebaseapp.com',
    projectId: 'mandorin-b6dd3',
    storageBucket: 'mandorin-b6dd3.firebasestorage.app',
    messagingSenderId: '183742036698',
    appId: '1:183742036698:web:402b5b0bea852b5cda03e3',
    measurementId: 'G-N90F4HHEM0',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = (() => {
    try {
        return initializeAuth(app, {
            persistence: getReactNativePersistence(AsyncStorage),
        });
    } catch {
        return getAuth(app);
    }
})();

// For more information on how to access Firebase in your project,
// see the Firebase documentation: https://firebase.google.com/docs/web/setup#access-firebase
