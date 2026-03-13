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

/**
 * @fileOverview Idempotent Firestore initializer.
 * Prepares the CMS collections with default documents if they are empty.
 * This ensures the admin panel has starting content to edit.
 */
export async function initializeFirestore(db: Firestore) {
  // Helper to check if a collection is empty
  const isCollectionEmpty = async (collectionName: string) => {
    try {
      const q = query(collection(db, collectionName), limit(1));
      const snap = await getDocs(q);
      return snap.empty;
    } catch (e) {
      console.warn(`Could not check collection ${collectionName}:`, e);
      return false; // Assume not empty on error to prevent overwrites
    }
  };

  console.log('Checking Firestore CMS initialization...');

  // 1. Hero Content
  if (await isCollectionEmpty('hero')) {
    const defaultHero = [
      { 
        id: 'h1', 
        headline: "Infinite Possibilities within....", 
        subheadline: "Explore the world of outdoor with us", 
        imageUrl: "/hero%20section/hero-1.webp" 
      },
      { 
        id: 'h2', 
        headline: "Vibrant Campaigns", 
        subheadline: "Leading the way in Northeast India", 
        imageUrl: "/hero%20section/hero-2.webp" 
      },
      { 
        id: 'h3', 
        headline: "Strategic Locations", 
        subheadline: "Your brand, everywhere it matters", 
        imageUrl: "/hero%20section/hero-3.webp" 
      },
    ];
    for (const item of defaultHero) {
      await setDoc(doc(db, 'hero', item.id), item);
    }
    console.log('Initialized Hero collection');
  }

  // 2. Solutions (Services)
  if (await isCollectionEmpty('solutions')) {
    await setDoc(doc(db, 'solutions', 'branding'), {
      id: 'branding',
      title: "Outdoor Advertising",
      description: "Premium billboard and hoarding solutions.",
      iconUrl: "https://picsum.photos/seed/service1/600/400"
    });
    await setDoc(doc(db, 'solutions', 'events'), {
      id: 'events',
      title: "Event Marketing",
      description: "Experiential event branding and activation.",
      iconUrl: "https://picsum.photos/seed/service2/600/400"
    });
    console.log('Initialized Solutions collection');
  }

  // 3. Inventory (Media Items)
  if (await isCollectionEmpty('inventory')) {
    await setDoc(doc(db, 'inventory', 'sample'), {
      id: 'sample',
      locationName: "Guwahati Billboard",
      imageUrl: "/amcom/1.jpeg",
      description: "High visibility highway billboard."
    });
    console.log('Initialized Inventory collection');
  }

  // 4. Coverage (Coverage Areas)
  if (await isCollectionEmpty('coverage')) {
    await setDoc(doc(db, 'coverage', 'northeast'), {
      id: 'northeast',
      regionName: "Assam",
      cityNames: ["Guwahati", "Silchar", "Dibrugarh"]
    });
    console.log('Initialized Coverage collection');
  }

  // 5. Contact (Contact Info)
  if (await isCollectionEmpty('contact')) {
    await setDoc(doc(db, 'contact', 'main'), {
      id: 'main',
      address: "Guwahati, Assam",
      phoneNumber: "+91XXXXXXXXXX",
      emailAddress: "info@amcom.co.in"
    });
    console.log('Initialized Contact collection');
  }

  console.log('Firestore initialization check complete.');
}