import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  updateDoc,
  doc,
  getDoc,
} from 'firebase/firestore';
import { db } from '../config/firebase';

const USERS_COLLECTION = 'users';

// Create a new user document in Firestore
export async function createUserDocument(uid, userData) {
  try {
    await addDoc(collection(db, USERS_COLLECTION), {
      uid,
      ...userData,
      createdAt: new Date().toISOString(),
      status: 'pending', // pending, approved, rejected
    });
  } catch (error) {
    console.error('Error creating user document:', error);
    throw error;
  }
}

// Get user document by UID
export async function getUserByUid(uid) {
  try {
    const q = query(collection(db, USERS_COLLECTION), where('uid', '==', uid));
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) return null;
    return {
      id: querySnapshot.docs[0].id,
      ...querySnapshot.docs[0].data(),
    };
  } catch (error) {
    console.error('Error getting user:', error);
    throw error;
  }
}

// Get all users (for admin dashboard)
export async function getAllUsers() {
  try {
    const querySnapshot = await getDocs(collection(db, USERS_COLLECTION));
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error('Error getting all users:', error);
    throw error;
  }
}

// Get users by status
export async function getUsersByStatus(status) {
  try {
    const q = query(
      collection(db, USERS_COLLECTION),
      where('status', '==', status)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error('Error getting users by status:', error);
    throw error;
  }
}

// Update user status (approve/reject)
export async function updateUserStatus(docId, status) {
  try {
    const userRef = doc(db, USERS_COLLECTION, docId);
    await updateDoc(userRef, {
      status,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error updating user status:', error);
    throw error;
  }
}

// Get user role (student, teacher, admin)
export async function getUserRole(uid) {
  try {
    const user = await getUserByUid(uid);
    return user?.role || null;
  } catch (error) {
    console.error('Error getting user role:', error);
    throw error;
  }
}
