'use client';

import { useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase, setDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase';
import { collection, doc, query, orderBy } from 'firebase/firestore';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Trash2, Plus } from 'lucide-react';

/**
 * @fileOverview Editor for the Hero Carousel content (hero_slides collection).
 */
export default function HeroEditor() {
  const firestore = useFirestore();
  const heroRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'hero_slides'), orderBy('order', 'asc'));
  }, [firestore]);
  
  const { data: heroItems } = useCollection(heroRef);

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [order, setOrder] = useState('1');

  const handleAdd = () => {
    if (!title || !imageUrl || !firestore) return;
    const id = crypto.randomUUID();
    const heroCollection = collection(firestore, 'hero_slides');
    setDocumentNonBlocking(doc(heroCollection, id), {
      id,
      title,
      subtitle,
      image: imageUrl,
      order: parseInt(order) || 1
    }, { merge: true });
    
    // Reset form
    setTitle('');
    setSubtitle('');
    setImageUrl('');
    setOrder((prev) => (parseInt(prev) + 1).toString());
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
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Premium Outdoor Solutions \n in Northeast India" />
          </div>
          <div className="grid gap-2">
            <Label>Subheadline (Use \n for line breaks)</Label>
            <Input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="Subtitle text..." />
          </div>
          <div className="grid gap-2">
            <Label>Image URL (WebP preferred)</Label>
            <Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="/hero%20section/hero-1.webp" />
          </div>
          <div className="grid gap-2">
            <Label>Display Order</Label>
            <Input type="number" value={order} onChange={(e) => setOrder(e.target.value)} />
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
              <img src={item.image} alt={item.title} className="object-cover w-full h-full" />
              <div className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                Order: {item.order}
              </div>
            </div>
            <CardContent className="pt-4 space-y-2">
              <p className="font-bold truncate">{item.title}</p>
              <p className="text-sm text-muted-foreground truncate">{item.subtitle}</p>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button 
                variant="destructive" 
                size="sm" 
                onClick={() => {
                  if (firestore) {
                    deleteDocumentNonBlocking(doc(firestore, 'hero_slides', item.id));
                  }
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}