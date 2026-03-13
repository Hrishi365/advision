'use client';

import { useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase, updateDocumentNonBlocking, deleteDocumentNonBlocking, setDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Trash2, Plus, GripVertical, Briefcase } from 'lucide-react';
import ImageUploader from './ImageUploader';

export default function SolutionsEditor() {
  const firestore = useFirestore();
  const solutionsRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'solutions');
  }, [firestore]);
  
  const { data: services } = useCollection(solutionsRef);

  const handleAdd = () => {
    if (!firestore) return;
    const id = crypto.randomUUID();
    const ref = collection(firestore, 'solutions');
    setDocumentNonBlocking(doc(ref, id), {
      id,
      title: "New OOH Solution",
      description: "Describe how this advertising medium works.",
      iconUrl: "https://picsum.photos/seed/service/600/400"
    }, { merge: true });
  };

  const updateService = (id: string, updates: any) => {
    if (!firestore) return;
    updateDocumentNonBlocking(doc(firestore, 'solutions', id), updates);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between sticky top-20 z-10 bg-background/80 backdrop-blur py-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold">Deliverables & Solutions</h2>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Service Catalog</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="mr-2 h-4 w-4" /> Add Deliverable
        </Button>
      </div>

      <div className="space-y-4">
        {services?.map((item) => (
          <Card key={item.id} className="border shadow-sm hover:shadow-md transition-all">
            <div className="flex flex-col md:flex-row items-stretch">
              <div className="w-full md:w-40 bg-muted shrink-0 relative overflow-hidden group">
                <img src={item.iconUrl} alt={item.title} className="object-cover w-full h-full" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                  <ImageUploader 
                    folder="solutions" 
                    onUploadComplete={(url) => updateService(item.id, { iconUrl: url })} 
                  />
                </div>
              </div>
              
              <div className="flex-1 p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <Input 
                    className="text-xl font-bold border-none p-0 focus-visible:ring-0 bg-transparent h-auto" 
                    value={item.title}
                    onChange={(e) => updateService(item.id, { title: e.target.value })}
                  />
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => {
                      if (!firestore) return;
                      deleteDocumentNonBlocking(doc(firestore, 'solutions', item.id));
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                
                <Textarea 
                  className="text-muted-foreground border-none p-0 focus-visible:ring-0 bg-transparent min-h-[80px] resize-none" 
                  value={item.description}
                  onChange={(e) => updateService(item.id, { description: e.target.value })}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {services?.length === 0 && (
        <div className="text-center py-20 border-2 border-dashed rounded-2xl bg-muted/20">
          <Briefcase className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground font-medium">No solutions added yet.</p>
        </div>
      )}
    </div>
  );
}
