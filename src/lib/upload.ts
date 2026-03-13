'use client';

import { ref, uploadBytes, getDownloadURL, FirebaseStorage } from 'firebase/storage';

/**
 * Uploads a file to Firebase Storage and returns the public download URL.
 * @param storage Firebase Storage instance
 * @param path Storage path (e.g., 'cms/hero/image.png')
 * @param file File object from input
 */
export async function uploadToCMS(
  storage: FirebaseStorage,
  path: string,
  file: File
): Promise<string> {
  const storageRef = ref(storage, path);
  
  // Basic compression/size check could be added here if needed, 
  // but for now we do a direct upload
  const snapshot = await uploadBytes(storageRef, file);
  return getDownloadURL(snapshot.ref);
}