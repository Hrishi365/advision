'use client';

import { useState, useEffect } from 'react';
import { useFirestore, useCollection, useMemoFirebase, updateDocumentNonBlocking, deleteDocumentNonBlocking, setDocumentNonBlocking } from '@/firebase';
import { collection, doc, query, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Trash2, Plus, GripVertical, ImageIcon, Loader2 } from 'lucide-react';
import ImageUploader from './ImageUploader';

// DND Kit
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  order: number;
}

function SortableItem({ slide, onDelete }: { slide: HeroSlide; onDelete: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: slide.id });
  const firestore = useFirestore();

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 0,
    opacity: isDragging ? 0.5 : 1,
  };

  const updateSlide = (updates: Partial<HeroSlide>) => {
    if (!firestore) return;
    updateDocumentNonBlocking(doc(firestore, 'hero_slides', slide.id), updates);
  };

  return (
    <div ref={setNodeRef} style={style} className="group mb-4">
      <Card className="border shadow-sm hover:shadow-md transition-shadow overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-48 aspect-video relative bg-muted rounded-l-lg overflow-hidden shrink-0">
            <img src={slide.image} alt={slide.title} className="object-cover w-full h-full" />
            <div className="absolute top-2 right-2 flex gap-1">
              <Button 
                size="icon" 
                variant="destructive" 
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" 
                onClick={() => onDelete(slide.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="flex-1 p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div className="space-y-1 w-full">
                <Input 
                  className="font-bold text-lg border-none p-0 focus-visible:ring-0 bg-transparent" 
                  value={slide.title}
                  onChange={(e) => updateSlide({ title: e.target.value })}
                  placeholder="Slide Headline"
                />
                <Input 
                  className="text-muted-foreground border-none p-0 focus-visible:ring-0 h-auto bg-transparent" 
                  value={slide.subtitle}
                  onChange={(e) => updateSlide({ subtitle: e.target.value })}
                  placeholder="Slide Subheadline"
                />
              </div>
              <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing p-2 text-muted-foreground hover:text-primary transition-colors">
                <GripVertical className="h-5 w-5" />
              </div>
            </div>
            
            <ImageUploader 
              folder="hero" 
              currentUrl={slide.image} 
              onUploadComplete={(url) => updateSlide({ image: url })} 
            />
          </div>
        </div>
      </Card>
    </div>
  );
}

export default function HeroEditor() {
  const firestore = useFirestore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const heroRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'hero_slides'), orderBy('order', 'asc'));
  }, [firestore]);
  
  const { data: heroItems } = useCollection<HeroSlide>(heroRef);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!heroItems || !over || active.id === over.id || !firestore) return;

    const oldIndex = heroItems.findIndex((i) => i.id === active.id);
    const newIndex = heroItems.findIndex((i) => i.id === over.id);
    const newOrder = arrayMove(heroItems, oldIndex, newIndex);

    newOrder.forEach((item, index) => {
      updateDocumentNonBlocking(doc(firestore, 'hero_slides', item.id), { order: index + 1 });
    });
  };

  const handleAdd = () => {
    if (!firestore) return;
    const id = crypto.randomUUID();
    const order = (heroItems?.length || 0) + 1;
    setDocumentNonBlocking(doc(firestore, 'hero_slides', id), {
      id,
      title: "New Billboard Campaign",
      subtitle: "Capturing hearts and minds across the Northeast.",
      image: "/hero%20section/hero-1.webp",
      order
    }, { merge: true });
  };

  const handleDelete = (id: string) => {
    if (!firestore) return;
    deleteDocumentNonBlocking(doc(firestore, 'hero_slides', id));
  };

  if (!isMounted) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between sticky top-20 z-10 bg-background/80 backdrop-blur py-4">
        <h2 className="text-xl font-bold">Hero Slide Manager</h2>
        <Button onClick={handleAdd}>
          <Plus className="mr-2 h-4 w-4" /> Add Slide
        </Button>
      </div>

      <DndContext 
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext 
          items={heroItems?.map(i => i.id) || []}
          strategy={verticalListSortingStrategy}
        >
          {heroItems?.map((slide) => (
            <SortableItem key={slide.id} slide={slide} onDelete={handleDelete} />
          ))}
        </SortableContext>
      </DndContext>

      {heroItems?.length === 0 && (
        <div className="text-center py-20 border-2 border-dashed rounded-2xl bg-muted/20">
          <ImageIcon className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground font-medium">No hero slides found. Click "Add Slide" to begin.</p>
        </div>
      )}
    </div>
  );
}
