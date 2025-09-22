import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  deleteUser,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign up function
  async function signup(email, password, userData) {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Update user profile with display name
    await updateProfile(user, {
      displayName: userData.name
    });

    // Save additional user data to Firestore (excluding password and other sensitive data)
    const userDocData = {
      uid: user.uid,
      email: user.email,
      name: userData.name,
      userType: userData.userType,
      createdAt: serverTimestamp(),
      // Include additional profile data but exclude sensitive fields
      ...(userData.phone && { phone: userData.phone }),
      ...(userData.age && { age: userData.age }),
      ...(userData.gender && { gender: userData.gender }),
      ...(userData.dosha && { dosha: userData.dosha }),
      ...(userData.medicalHistory && { medicalHistory: userData.medicalHistory }),
      ...(userData.specialization && { specialization: userData.specialization }),
      ...(userData.experience && { experience: userData.experience })
    };

    await setDoc(doc(db, 'users', user.uid), userDocData);
    return userCredential;
  }

  // Login function
  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  // Logout function
  function logout() {
    return signOut(auth);
  }

  // Reset password function
  function resetPassword(email) {
    return sendPasswordResetEmail(auth, email);
  }

  // Delete account function
  async function deleteAccount() {
    if (currentUser) {
      // Note: deleteUser() requires recent authentication
      // In a production app, you should prompt for re-authentication before deletion
      try {
        // Optionally soft-delete user document instead of hard delete
        // This preserves data integrity for related records
        await setDoc(doc(db, 'users', currentUser.uid), {
          deletedAt: serverTimestamp(),
          active: false
        }, { merge: true });
        
        // Delete the user account from Firebase Auth
        await deleteUser(currentUser);
      } catch (error) {
        if (error.code === 'auth/requires-recent-login') {
          throw new Error('Please log in again before deleting your account for security.');
        }
        throw error;
      }
    }
  }

  // Load user profile from Firestore
  async function loadUserProfile(uid) {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        setUserProfile(userDoc.data());
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        await loadUserProfile(user.uid);
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userProfile,
    signup,
    login,
    logout,
    resetPassword,
    deleteAccount,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}