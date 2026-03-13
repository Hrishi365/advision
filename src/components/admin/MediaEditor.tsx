'use client';

import { useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase, setDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Trash2, Plus } from 'lucide-react';

/**
 * @fileOverview Editor for Media Inventory items.
 */
export default function MediaEditor() {
  const firestore = useFirestore();
  const mediaRef = useMemoFirebase(() => collection(firestore, 'mediaItems'), [firestore]);
  const { data: mediaItems } = useCollection(mediaRef);

  const [location, setLocation] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [desc, setDesc] = useState('');

  const handleAdd = () => {
    if (!location || !imageUrl) return;
    const id = crypto.randomUUID();
    setDocumentNonBlocking(doc(mediaRef, id), {
      id,
      locationName: location,
      imageUrl,
      description: desc || 'Inventory location'
    }, { merge: true });
    setLocation('');
    setImageUrl('');
    setDesc('');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add Inventory Media Item</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label>Location Name</Label>
            <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Guwahati - MG Road" />
          </div>
          <div className="grid gap-2">
            <Label>Image URL</Label>
            <Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label>Brief Description (Optional)</Label>
            <Input value={desc} onChange={(e) => setDesc(e.target.value)} />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleAdd} className="w-full">
            <Plus className="mr-2 h-4 w-4" /> Add Item
          </Button>
        </CardFooter>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mediaItems?.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <div className="aspect-video bg-muted relative">
              <img src={item.imageUrl} alt={item.locationName} className="object-cover w-full h-full" />
            </div>
            <CardContent className="pt-4">
              <h4 className="font-bold truncate">{item.locationName}</h4>
            </CardContent>
            <CardFooter className="justify-end">
              <Button variant="destructive" size="sm" onClick={() => deleteDocumentNonBlocking(doc(mediaRef, item.id))}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
