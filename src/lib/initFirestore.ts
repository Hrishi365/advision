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
  if (await isCollectionEmpty('heroContent')) {
    const defaultHero = [
      { 
        id: 'h1', 
        headline: "Infinite Possibilities within....", 
        subheadline: "Explore the world of outdoor with us", 
        imageUrl: "/hero section/1.jpg.jpeg" 
      },
      { 
        id: 'h2', 
        headline: "Vibrant Campaigns", 
        subheadline: "Leading the way in Northeast India", 
        imageUrl: "/hero section/2.jpg.jpeg" 
      },
      { 
        id: 'h3', 
        headline: "Strategic Locations", 
        subheadline: "Your brand, everywhere it matters", 
        imageUrl: "/hero section/3.jpg.jpeg" 
      },
    ];
    for (const item of defaultHero) {
      await setDoc(doc(db, 'heroContent', item.id), item);
    }
    console.log('Initialized Hero collection');
  }

  // 2. Solutions (Services)
  if (await isCollectionEmpty('services')) {
    await setDoc(doc(db, 'services', 'branding'), {
      id: 'branding',
      title: "Outdoor Advertising",
      description: "Premium billboard and hoarding solutions.",
      iconUrl: "https://picsum.photos/seed/service1/600/400"
    });
    await setDoc(doc(db, 'services', 'events'), {
      id: 'events',
      title: "Event Marketing",
      description: "Experiential event branding and activation.",
      iconUrl: "https://picsum.photos/seed/service2/600/400"
    });
    console.log('Initialized Solutions collection');
  }

  // 3. Inventory (Media Items)
  if (await isCollectionEmpty('mediaItems')) {
    await setDoc(doc(db, 'mediaItems', 'sample'), {
      id: 'sample',
      locationName: "Guwahati Billboard",
      imageUrl: "/amcom/1.jpeg",
      description: "High visibility highway billboard."
    });
    console.log('Initialized Inventory collection');
  }

  // 4. Coverage (Coverage Areas)
  if (await isCollectionEmpty('coverageAreas')) {
    await setDoc(doc(db, 'coverageAreas', 'northeast'), {
      id: 'northeast',
      regionName: "Assam",
      cityNames: ["Guwahati", "Silchar", "Dibrugarh"]
    });
    console.log('Initialized Coverage collection');
  }

  // 5. Contact (Contact Info)
  if (await isCollectionEmpty('contactInfo')) {
    await setDoc(doc(db, 'contactInfo', 'main'), {
      id: 'main',
      address: "Guwahati, Assam",
      phoneNumber: "+91XXXXXXXXXX",
      emailAddress: "info@amcom.co.in"
    });
    console.log('Initialized Contact collection');
  }

  // 6. Roles Admin
  if (await isCollectionEmpty('roles_admin')) {
    await setDoc(doc(db, 'roles_admin', 'ADMIN_UID'), {
      role: "admin"
    });
    console.log('Initialized Admin roles placeholder');
  }

  console.log('Firestore initialization check complete.');
}
