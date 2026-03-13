'use client';

import { useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase, setDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Trash2, Plus, Save } from 'lucide-react';

/**
 * @fileOverview Editor for the Hero Carousel content.
 */
export default function HeroEditor() {
  const firestore = useFirestore();
  const heroRef = useMemoFirebase(() => collection(firestore, 'heroContent'), [firestore]);
  const { data: heroItems } = useCollection(heroRef);

  const [newHeadline, setNewHeadline] = useState('');
  const [newSubheadline, setNewSubheadline] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');

  const handleAdd = () => {
    if (!newHeadline || !newImageUrl) return;
    const id = crypto.randomUUID();
    setDocumentNonBlocking(doc(heroRef, id), {
      id,
      headline: newHeadline,
      subheadline: newSubheadline,
      imageUrl: newImageUrl
    }, { merge: true });
    setNewHeadline('');
    setNewSubheadline('');
    setNewImageUrl('');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add New Hero Slide</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label>Headline (Use \n for line breaks)</Label>
            <Input value={newHeadline} onChange={(e) => setNewHeadline(e.target.value)} placeholder="e.g. Premium Outdoor Solutions \n in Northeast India" />
          </div>
          <div className="grid gap-2">
            <Label>Subheadline (Use \n for line breaks)</Label>
            <Input value={newSubheadline} onChange={(e) => setNewSubheadline(e.target.value)} placeholder="Subtitle text..." />
          </div>
          <div className="grid gap-2">
            <Label>Image URL (WebP preferred)</Label>
            <Input value={newImageUrl} onChange={(e) => setNewImageUrl(e.target.value)} placeholder="/hero section/hero-1.webp" />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleAdd} className="w-full">
            <Plus className="mr-2 h-4 w-4" /> Add Slide
          </Button>
        </CardFooter>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {heroItems?.map((item) => (
          <Card key={item.id}>
            <div className="aspect-video relative overflow-hidden rounded-t-lg bg-muted">
              <img src={item.imageUrl} alt={item.headline} className="object-cover w-full h-full" />
            </div>
            <CardContent className="pt-4 space-y-2">
              <p className="font-bold truncate">{item.headline}</p>
              <p className="text-sm text-muted-foreground truncate">{item.subheadline}</p>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button variant="destructive" size="sm" onClick={() => deleteDocumentNonBlocking(doc(heroRef, item.id))}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
