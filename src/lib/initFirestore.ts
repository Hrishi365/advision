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
 * @fileOverview Full static-to-firestore synchronization script.
 * Populates CMS collections with the entire project dataset if empty.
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

  console.log('Initiating Full CMS Synchronization...');

  // 1. Hero Slides (9 Slides)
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

  // 2. Solutions (9 Deliverables)
  if (await isCollectionEmpty('solutions')) {
    const defaultSolutions = [
      { id: "billboards", title: "Billboard Advertising", description: "Prime locations for maximum visibility across Northeast India.", iconUrl: "/amcom/hoarding.JPG" },
      { id: "unipoles", title: "Unipoles/Monopoles", description: "Large-format structures with high elevation and 360-degree visibility.", iconUrl: "/amcom/bilboard.JPG" },
      { id: "bus-shelter", title: "Bus Shelter Advertising", description: "Engage with commuters daily in high-traffic urban areas.", iconUrl: "/amcom/bus.jpeg" },
      { id: "pole-kiosk", title: "Pole Kiosk Advertising", description: "Cost-effective street-level advertising mounted on street lamp poles.", iconUrl: "/amcom/pole.jpg" },
      { id: "transit", title: "Transit Advertising", description: "Mobile branding on buses and auto-rickshaws across the region.", iconUrl: "/amcom/auto.jpeg" },
      { id: "mall-promotion", title: "Mall Promotion", description: "Target shoppers at the point of purchase with premium indoor media.", iconUrl: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5" },
      { id: "leds", title: "Digital LED Billboards", description: "High-impact dynamic content updated in real-time in footfall hubs.", iconUrl: "/amcom/led.JPG" },
      { id: "wall-painting", title: "Wall Painting", description: "Large-scale hand-painted ads for permanent visibility in local communities.", iconUrl: "/amcom/wall.JPG" },
      { id: "retail-activation", title: "Retail Activation", description: "In-shop branding and product launches to transform shopping experiences.", iconUrl: "/amcom/retail.jpeg" }
    ];
    for (let i = 0; i < defaultSolutions.length; i++) {
      const sol = defaultSolutions[i];
      await setDoc(doc(db, 'solutions', sol.id), { ...sol, order: i + 1 });
    }
    console.log('Synchronized 9 solutions to solutions collection');
  }

  // 3. Inventory (6 Items)
  if (await isCollectionEmpty('inventory_items')) {
    const staticMediaSites = ["media-site-1", "media-site-2", "media-site-3", "media-site-4", "media-site-5", "media-site-6"];
    for (let i = 0; i < staticMediaSites.length; i++) {
      const id = staticMediaSites[i];
      const placeholder = PlaceHolderImages.find(img => img.id === id);
      if (placeholder) {
        await setDoc(doc(db, 'inventory_items', id), {
          id,
          locationName: placeholder.description,
          imageUrl: placeholder.imageUrl,
          description: "Premium inventory location in Northeast India",
          order: i + 1
        });
      }
    }
    console.log('Synchronized 6 inventory items');
  }

  // 4. Coverage Regions (8 States)
  if (await isCollectionEmpty('coverage_regions')) {
    const staticStates = ["coverage-assam", "coverage-arunachal", "coverage-manipur", "coverage-meghalaya", "coverage-mizoram", "coverage-nagaland", "coverage-tripura", "coverage-sikkim"];
    for (let i = 0; i < staticStates.length; i++) {
      const id = staticStates[i];
      const placeholder = PlaceHolderImages.find(img => img.id === id);
      if (placeholder) {
        await setDoc(doc(db, 'coverage_regions', id), {
          id,
          regionName: placeholder.id.replace('coverage-', '').toUpperCase(),
          cityNames: placeholder.cities || [],
          order: i + 1
        });
      }
    }
    console.log('Synchronized 8 coverage regions');
  }

  // 5. Contact Info
  if (await isCollectionEmpty('contact_info')) {
    await setDoc(doc(db, 'contact_info', 'main'), {
      id: 'main',
      address: "H.NO. 35, Dr. RP Road, Dispur, Last Gate, Guwahati PIN-781006 , ASSAM",
      phoneNumber: "98644-26061",
      emailAddress: "marketing@amcom.co.in"
    });
    console.log('Synchronized contact information');
  }

  console.log('Full CMS Initialization Complete.');
}