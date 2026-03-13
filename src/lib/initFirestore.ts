'use client';

import { 
  collection, 
  getDocs, 
  setDoc, 
  doc, 
  Firestore,
  query,
  limit
} from 'firebase/firestore';
import { PlaceHolderImages } from './placeholder-images';

/**
 * @fileOverview Idempotent Firestore initializer.
 * Prepares the CMS collections with default documents if they are empty.
 */
export async function initializeFirestore(db: Firestore) {
  const isCollectionEmpty = async (collectionName: string) => {
    try {
      const q = query(collection(db, collectionName), limit(1));
      const snap = await getDocs(q);
      return snap.empty;
    } catch (e) {
      console.warn(`Could not check collection ${collectionName}:`, e);
      return false;
    }
  };

  console.log('Checking Firestore CMS initialization...');

  // 1. Hero Slides (Synchronize all 9 from static library)
  if (await isCollectionEmpty('hero_slides')) {
    const staticHeroIds = ["hero-1", "hero-2", "hero-3", "hero-4", "hero-5", "hero-6", "hero-7", "hero-8", "hero-9"];
    for (let i = 0; i < staticHeroIds.length; i++) {
      const id = staticHeroIds[i];
      const placeholder = PlaceHolderImages.find(img => img.id === id);
      if (placeholder) {
        await setDoc(doc(db, 'hero_slides', id), {
          id,
          image: placeholder.imageUrl,
          title: "Outdoor Advertising Solutions \n in Northeast India",
          subtitle: "Reach Millions, One Media. Turning Vision into Your Landmark. \n A pioneer in Northeast India Outdoor Advertising.",
          order: i + 1
        });
      }
    }
    console.log('Synchronized 9 slides to hero_slides');
  }

  // 2. Solutions
  if (await isCollectionEmpty('solutions')) {
    await setDoc(doc(db, 'solutions', 'branding'), {
      id: 'branding',
      title: "Outdoor Advertising",
      description: "Premium billboard and hoarding solutions.",
      iconUrl: "https://picsum.photos/seed/service1/600/400"
    });
    console.log('Initialized Solutions');
  }

  // 3. Inventory
  if (await isCollectionEmpty('inventory')) {
    await setDoc(doc(db, 'inventory', 'sample'), {
      id: 'sample',
      locationName: "Guwahati Billboard",
      imageUrl: "/amcom/1.jpeg",
      description: "High visibility highway billboard."
    });
    console.log('Initialized Inventory');
  }

  // 4. Coverage
  if (await isCollectionEmpty('coverage')) {
    await setDoc(doc(db, 'coverage', 'northeast'), {
      id: 'northeast',
      regionName: "Assam",
      cityNames: ["Guwahati", "Silchar", "Dibrugarh"]
    });
    console.log('Initialized Coverage');
  }

  // 5. Contact
  if (await isCollectionEmpty('contact')) {
    await setDoc(doc(db, 'contact', 'main'), {
      id: 'main',
      address: "Guwahati, Assam",
      phoneNumber: "+91XXXXXXXXXX",
      emailAddress: "info@amcom.co.in"
    });
    console.log('Initialized Contact');
  }

  console.log('Firestore initialization complete.');
}