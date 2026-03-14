'use client';

import { useState, useEffect } from 'react';
import { useFirestore, useCollection, useMemoFirebase, updateDocumentNonBlocking, deleteDocumentNonBlocking, setDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Trash2, Plus, GripVertical, Briefcase, Bus, Columns, ShoppingBag, Store, Signpost, MonitorPlay, ArrowRight, Paintbrush, Loader2 } from 'lucide-react';
import ImageUploader from './ImageUploader';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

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

const BillboardIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="18" height="10" x="3" y="3" rx="1" />
    <path d="M7 13v5" />
    <path d="M17 13v5" />
    <path d="M12 13v5" />
    <path d="M5 18h14" />
  </svg>
);

const BusShelterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 18h16" />
    <path d="M5 18v-8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8" />
    <path d="M8 12h8" />
    <path d="M2 18h2" />
    <path d="M20 18h2" />
  </svg>
);

/**
 * Shared icon mapping logic to ensure consistency between Admin and Frontend.
 */
export const getIconForSolution = (title: string = '') => {
  const lower = title.toLowerCase();
  if (lower.includes('billboard')) return <BillboardIcon className="w-5 h-5" />;
  if (lower.includes('unipole') || lower.includes('monopole')) return <Columns className="w-5 h-5" />;
  if (lower.includes('bus shelter') || lower.includes('bus q shelter') || lower.includes('q shelter')) return <BusShelterIcon className="w-5 h-5" />;
  if (lower.includes('pole kiosk')) return <Signpost className="w-5 h-5" />;
  if (lower.includes('transit') || lower.includes('auto') || lower.includes('bus')) return <Bus className="w-5 h-5" />;
  if (lower.includes('mall')) return <ShoppingBag className="w-5 h-5" />;
  if (lower.includes('led')) return <MonitorPlay className="w-5 h-5" />;
  if (lower.includes('wall')) return <Paintbrush className="w-5 h-5" />;
  return <Store className="w-5 h-5" />;
};

interface SolutionItem {
  id: string;
  title: string;
  description: string;
  iconUrl: string;
  order?: number;
}

function SortableNavItem({ 
  item, 
  isActive, 
  onClick 
}: { 
  item: SolutionItem; 
  isActive: boolean; 
  onClick: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="flex items-center gap-1 group w-full mb-1">
      <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing p-1 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
        <GripVertical className="h-4 w-4" />
      </div>
      <button
        onClick={onClick}
        className={cn(
          "flex items-center gap-4 p-3 text-left rounded-lg transition-all w-full flex-1 border border-transparent",
          isActive
            ? "bg-primary/10 text-primary font-semibold border-primary/20"
            : "text-foreground/70 hover:bg-muted/80"
        )}
      >
        <div className="text-primary">
          {getIconForSolution(item.title)}
        </div>
        <span className="text-sm font-medium truncate">{item.title}</span>
      </button>
    </div>
  );
}

export default function SolutionsEditor() {
  const firestore = useFirestore();
  const [activeId, setActiveId] = useState<string | null>(null);

  const solutionsRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'solutions');
  }, [firestore]);
  
  const { data: rawServices, isLoading } = useCollection<SolutionItem>(solutionsRef);

  // Client-side sorting
  const services = rawServices?.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

  useEffect(() => {
    if (!activeId && services && services.length > 0) {
      setActiveId(services[0].id);
    }
  }, [services, activeId]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!services || !over || active.id === over.id || !firestore) return;

    const oldIndex = services.findIndex((i) => i.id === active.id);
    const newIndex = services.findIndex((i) => i.id === over.id);
    const newOrderList = arrayMove(services, oldIndex, newIndex);

    newOrderList.forEach((item, index) => {
      updateDocumentNonBlocking(doc(firestore, 'solutions', item.id), { order: index + 1 });
    });
  };

  const handleAdd = () => {
    if (!firestore) return;
    const id = crypto.randomUUID();
    const order = (services?.length || 0) + 1;
    setDocumentNonBlocking(doc(firestore, 'solutions', id), {
      id,
      title: "New Deliverable",
      description: "Enter detailed service description here.",
      iconUrl: "https://picsum.photos/seed/service/600/400",
      order
    }, { merge: true });
    setActiveId(id);
  };

  const updateActive = (updates: Partial<SolutionItem>) => {
    if (!firestore || !activeId) return;
    updateDocumentNonBlocking(doc(firestore, 'solutions', activeId), updates);
  };

  const handleDelete = () => {
    if (!firestore || !activeId) return;
    deleteDocumentNonBlocking(doc(firestore, 'solutions', activeId));
    setActiveId(null);
  };

  const activeItem = services?.find(s => s.id === activeId);

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between sticky top-20 z-10 bg-background/80 backdrop-blur py-4 border-b">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">Deliverables Visual Editor</h2>
          <p className="text-sm text-muted-foreground uppercase tracking-widest font-bold">Manage your service catalog items</p>
        </div>
        <Button onClick={handleAdd} className="shadow-lg">
          <Plus className="mr-2 h-4 w-4" /> Add Deliverable
        </Button>
      </div>

      <Card className="bg-card border-none shadow-2xl overflow-hidden min-h-[600px]">
        <div className="grid grid-cols-1 md:grid-cols-4 h-full">
          {/* Sidebar Navigation */}
          <div className="col-span-1 border-r bg-muted/30 p-4 flex flex-col gap-4">
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 px-3">Tabs (Drag to reorder)</div>
            <div className="space-y-1 overflow-y-auto max-h-[600px] pr-1 custom-scrollbar">
              {isLoading ? (
                <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
              ) : services && services.length > 0 ? (
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                  <SortableContext items={services.map(i => i.id)} strategy={verticalListSortingStrategy}>
                    {services.map((item) => (
                      <SortableNavItem
                        key={item.id}
                        item={item}
                        isActive={activeId === item.id}
                        onClick={() => setActiveId(item.id)}
                      />
                    ))}
                  </SortableContext>
                </DndContext>
              ) : (
                <div className="text-center py-8 text-xs text-muted-foreground italic">No deliverables found.</div>
              )}
            </div>
          </div>

          {/* Active Content Editor */}
          <div className="col-span-1 md:col-span-3 p-6 xl:p-10 bg-card">
            {activeItem ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start animate-in fade-in duration-500">
                <div className="space-y-6">
                  <div className="relative group rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-muted border-4 border-white">
                    <img
                      src={activeItem.iconUrl}
                      alt={activeItem.title}
                      className="object-cover w-full h-full"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                      <ImageUploader 
                        folder="solutions" 
                        onUploadComplete={(url) => updateActive({ iconUrl: url })} 
                      />
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10">
                          <Trash2 className="h-4 w-4 mr-2" /> Delete this deliverable
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the deliverable
                            "{activeItem.title}" and remove it from your website.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction 
                            onClick={handleDelete}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Service Title</div>
                    <Input 
                      className="text-3xl font-bold font-headline text-primary border-none p-0 focus-visible:ring-0 bg-transparent h-auto leading-tight" 
                      value={activeItem.title}
                      onChange={(e) => updateActive({ title: e.target.value })}
                      placeholder="e.g. Billboards"
                    />
                    
                    <div className="h-1 w-20 bg-accent rounded-full" />
                    
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mt-8 block">Detailed Description</div>
                    <Textarea 
                      className="text-foreground/80 text-base leading-relaxed border-none p-0 focus-visible:ring-0 bg-transparent min-h-[250px] resize-none" 
                      value={activeItem.description}
                      onChange={(e) => updateActive({ description: e.target.value })}
                      placeholder="Describe the impact and reach of this deliverable..."
                    />
                  </div>

                  <div className="pt-6 border-t flex items-center justify-between">
                    <div className="flex items-center gap-2 text-primary opacity-60">
                      <span className="text-xs font-bold uppercase tracking-wider">Explore More</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                    <div className="text-[10px] text-muted-foreground italic bg-muted px-2 py-1 rounded">Auto-generated Link</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-20 bg-muted/10 rounded-2xl border-2 border-dashed">
                <Briefcase className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
                <h3 className="text-lg font-medium text-foreground/50">No Deliverable Selected</h3>
                <p className="text-sm text-muted-foreground max-w-xs">Select a service from the left sidebar to start editing its content or upload a new image.</p>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
