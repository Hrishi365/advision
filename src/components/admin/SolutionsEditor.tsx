'use client';

import { useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase, setDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Trash2, Plus } from 'lucide-react';

export default function SolutionsEditor() {
  const firestore = useFirestore();
  const servicesRef = useMemoFirebase(() => collection(firestore, 'services'), [firestore]);
  const { data: services } = useCollection(servicesRef);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [iconUrl, setIconUrl] = useState('');

  const handleAdd = () => {
    if (!title || !description) return;
    const id = crypto.randomUUID();
    setDocumentNonBlocking(doc(servicesRef, id), {
      id,
      title,
      description,
      iconUrl: iconUrl || 'https://picsum.photos/seed/service/100/100'
    }, { merge: true });
    setTitle('');
    setDescription('');
    setIconUrl('');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add New Service</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label>Service Title</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label>Description</Label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label>Icon/Image URL (Optional)</Label>
            <Input value={iconUrl} onChange={(e) => setIconUrl(e.target.value)} />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleAdd} className="w-full">
            <Plus className="mr-2 h-4 w-4" /> Add Service
          </Button>
        </CardFooter>
      </Card>

      <div className="grid gap-4">
        {services?.map((item) => (
          <Card key={item.id} className="flex flex-col md:flex-row items-center p-4 gap-4">
            <div className="w-16 h-16 shrink-0 bg-muted rounded flex items-center justify-center overflow-hidden">
              <img src={item.iconUrl} alt={item.title} className="object-cover w-full h-full" />
            </div>
            <div className="flex-1 space-y-1">
              <h3 className="font-bold">{item.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
            </div>
            <Button variant="destructive" size="icon" onClick={() => deleteDocumentNonBlocking(doc(servicesRef, item.id))}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
