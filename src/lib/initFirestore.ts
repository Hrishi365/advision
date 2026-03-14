'use client';

import { 
  collection, 
  setDoc, 
  doc, 
  getDoc,
  deleteDoc,
  Firestore
} from 'firebase/firestore';
import { PlaceHolderImages } from './placeholder-images';

/**
 * @fileOverview Full static-to-firestore synchronization script.
 * Populates CMS collections with the entire project dataset if missing.
 * Aligned with the specific names and images from the live site.
 */
export async function initializeFirestore(db: Firestore) {
  console.log('Initiating CMS Synchronization check...');

  // 1. Cleanup Legacy/Placeholder data
  const cleanupLegacy = async () => {
    const legacySolutionIds = ["branding", "events"];
    for (const id of legacySolutionIds) {
      const docRef = doc(db, 'solutions', id);
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        console.log(`Cleaning up legacy document: solutions/${id}`);
        await deleteDoc(docRef);
      }
    }
  };

  // 2. Hero Slides (9 Slides)
  const syncHero = async () => {
    const staticHeroIds = ["hero-1", "hero-2", "hero-3", "hero-4", "hero-5", "hero-6", "hero-7", "hero-8", "hero-9"];
    for (let i = 0; i < staticHeroIds.length; i++) {
      const id = staticHeroIds[i];
      const docRef = doc(db, 'hero_slides', id);
      const snap = await getDoc(docRef);
      
      if (!snap.exists()) {
        const placeholder = PlaceHolderImages.find(img => img.id === id);
        if (placeholder) {
          await setDoc(docRef, {
            id,
            image: placeholder.imageUrl,
            title: "Outdoor Advertising Solutions \n in Northeast India",
            subtitle: "Reach Millions, One Media. Turning Vision into Your Landmark. \n A pioneer in Northeast India Outdoor Advertising.",
            order: i + 1
          });
        }
      }
    }
  };

  // 3. Solutions (9 Deliverables) - Exactly matching sidebar names
  const syncSolutions = async () => {
    const defaultSolutions = [
      { id: "billboards", title: "Billboards", description: "Prime locations for maximum visibility. We offer a wide range of outdoor media and billboards in key urban and highway locations, ensuring your brand stands out and captures attention in Northeast India.", iconUrl: "/amcom/hoarding.JPG" },
      { id: "unipoles", title: "Unipoles/Monopoles", description: "Large-format outdoor advertising structures with high elevation. Our unipoles and monopoles provide 360-degree visibility along high-traffic expressways and main arterial roads in Northeast India.", iconUrl: "/amcom/bilboard.JPG" },
      { id: "bus-shelter", title: "Bus Q shelter", description: "Engage with commuters daily. Our bus shelter advertising places your brand in high-traffic urban areas, providing repeated exposure as they wait for their daily commute.", iconUrl: "/amcom/bus.jpeg" },
      { id: "pole-kiosk", title: "Pole kiosk", description: "Cost-effective street-level advertising. Pole kiosks are strategically mounted on electricity and street lamp poles, offering high-frequency visibility across city streets.", iconUrl: "/amcom/pole.jpg" },
      { id: "transit", title: "Bus/Auto Branding", description: "Advertise on the move. Our transit advertising solutions cover buses and auto-rickshaws to reach a dynamic audience across Guwahati and deeper into local neighborhoods.", iconUrl: "/amcom/auto.jpeg" },
      { id: "mall-promotion", title: "Mall promotion", description: "Target shoppers at the point of purchase. We provide premium advertising spaces within major malls including standees, elevator branding, and floor graphics.", iconUrl: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5" },
      { id: "leds", title: "LEDs", description: "High-impact digital outdoor advertising. Our LED screens deliver dynamic, vibrant, and eye-catching content that can be updated in real-time in high-footfall areas.", iconUrl: "/amcom/led.JPG" },
      { id: "wall-painting", title: "Wall Painting", description: "Large-scale hand-painted advertisements on strategic building walls. This traditional medium offers permanent visibility and a raw, artistic appeal that resonates deeply in local communities.", iconUrl: "/amcom/wall.JPG" },
      { id: "retail-activation", title: "Retail activation", description: "Transform the shopping experience. We handle everything from in-shop branding and point-of-sale displays to comprehensive retail activation campaigns that drive sales.", iconUrl: "/amcom/retail.jpeg" }
    ];

    for (let i = 0; i < defaultSolutions.length; i++) {
      const sol = defaultSolutions[i];
      const docRef = doc(db, 'solutions', sol.id);
      const snap = await getDoc(docRef);
      if (!snap.exists() || snap.data()?.title !== sol.title) {
        await setDoc(docRef, { ...sol, order: i + 1 }, { merge: true });
      }
    }
  };

  // 4. Inventory (6 Items)
  const syncInventory = async () => {
    const staticMediaIds = ["media-site-1", "media-site-2", "media-site-3", "media-site-4", "media-site-5", "media-site-6"];
    for (let i = 0; i < staticMediaIds.length; i++) {
      const id = staticMediaIds[i];
      const docRef = doc(db, 'inventory_items', id);
      const snap = await getDoc(docRef);
      
      if (!snap.exists()) {
        const placeholder = PlaceHolderImages.find(img => img.id === id);
        if (placeholder) {
          await setDoc(docRef, {
            id,
            locationName: placeholder.description,
            imageUrl: placeholder.imageUrl,
            description: "Premium inventory location in Northeast India",
            order: i + 1
          });
        }
      }
    }
  };

  // 5. Coverage Regions (8 States)
  const syncCoverage = async () => {
    const staticStates = ["assam", "arunachal", "manipur", "meghalaya", "mizoram", "nagaland", "tripura", "sikkim"];
    for (let i = 0; i < staticStates.length; i++) {
      const stateId = staticStates[i];
      const id = `coverage-${stateId}`;
      const docRef = doc(db, 'coverage_regions', id);
      const snap = await getDoc(docRef);
      
      if (!snap.exists()) {
        const placeholder = PlaceHolderImages.find(img => img.id === id);
        if (placeholder) {
          await setDoc(docRef, {
            id,
            regionName: stateId.charAt(0).toUpperCase() + stateId.slice(1),
            cityNames: placeholder.cities || [],
            order: i + 1
          });
        }
      }
    }
  };

  // 6. Contact Info
  const syncContact = async () => {
    const docRef = doc(db, 'contact_info', 'main');
    const snap = await getDoc(docRef);
    if (!snap.exists()) {
      await setDoc(docRef, {
        id: 'main',
        address: "H.NO. 35, Dr. RP Road, Dispur, Last Gate, Guwahati PIN-781006 , ASSAM",
        phoneNumber: "98644-26061",
        emailAddress: "marketing@amcom.co.in"
      });
    }
  };

  try {
    await cleanupLegacy();
    await Promise.all([
      syncHero(),
      syncSolutions(),
      syncInventory(),
      syncCoverage(),
      syncContact()
    ]);
    console.log('CMS Sync Complete: Legacy data removed and current data verified.');
  } catch (err) {
    console.error('CMS Sync Failed:', err);
  }
}
