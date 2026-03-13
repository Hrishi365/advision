'use client';

import { useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase, updateDocumentNonBlocking, deleteDocumentNonBlocking, setDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Trash2, Plus, MapPin, Globe } from 'lucide-react';
import ImageUploader from './ImageUploader';

interface InventoryItem {
  id: string;
  locationName: string;
  imageUrl: string;
  description: string;
}

export default function MediaEditor() {
  const firestore = useFirestore();
  const mediaRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'inventory_items');
  }, [firestore]);
  
  const { data: mediaItems } = useCollection<InventoryItem>(mediaRef);

  const handleAdd = () => {
    if (!firestore) return;
    const id = crypto.randomUUID();
    const ref = collection(firestore, 'inventory_items');
    setDocumentNonBlocking(doc(ref, id), {
      id,
      locationName: "Guwahati - Prime Site",
      imageUrl: "https://picsum.photos/seed/media/600/400",
      description: "High footfall billboard in urban center."
    }, { merge: true });
  };

  const updateItem = (id: string, updates: Partial<InventoryItem>) => {
    if (!firestore) return;
    updateDocumentNonBlocking(doc(firestore, 'inventory_items', id), updates);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between sticky top-20 z-10 bg-background/80 backdrop-blur py-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold">Media Inventory</h2>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Showcase of Premium Locations</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="mr-2 h-4 w-4" /> Add Inventory Item
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {mediaItems?.map((item) => (
          <Card key={item.id} className="overflow-hidden flex flex-col group border shadow-sm hover:shadow-md transition-all">
            <div className="aspect-video relative bg-muted shrink-0">
              <img src={item.imageUrl} alt={item.locationName} className="object-cover w-full h-full" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4">
                <ImageUploader 
                  folder="inventory" 
                  onUploadComplete={(url) => updateItem(item.id, { imageUrl: url })} 
                />
              </div>
            </div>
            
            <CardContent className="flex-1 p-4 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3 w-3 text-primary" />
                  <Input 
                    className="font-bold border-none p-0 focus-visible:ring-0 h-auto bg-transparent" 
                    value={item.locationName}
                    onChange={(e) => updateItem(item.id, { locationName: e.target.value })}
                    placeholder="Location Name"
                  />
                </div>
                <Textarea 
                  className="text-xs text-muted-foreground min-h-[60px] border-none p-0 focus-visible:ring-0 bg-transparent resize-none" 
                  value={item.description}
                  onChange={(e) => updateItem(item.id, { description: e.target.value })}
                  placeholder="Location details..."
                />
              </div>
            </CardContent>
            
            <CardFooter className="bg-muted/30 p-2 flex justify-end">
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-muted-foreground hover:text-destructive"
                onClick={() => {
                  if (!firestore) return;
                  deleteDocumentNonBlocking(doc(firestore, 'inventory_items', item.id));
                }}
              >
                <Trash2 className="h-4 w-4 mr-1" /> Delete
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {mediaItems?.length === 0 && (
        <div className="text-center py-20 border-2 border-dashed rounded-2xl bg-muted/20">
          <Globe className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground font-medium">Your inventory is empty. Click "Add Inventory Item" to showcase sites.</p>
        </div>
      )}
    </div>
  );
}
