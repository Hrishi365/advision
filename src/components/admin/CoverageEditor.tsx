'use client';

import { useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase, updateDocumentNonBlocking, deleteDocumentNonBlocking, setDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Trash2, Plus, MapPin } from 'lucide-react';
import CityManager from './CityManager';

interface Region {
  id: string;
  regionName: string;
  cityNames: string[];
}

export default function CoverageEditor() {
  const firestore = useFirestore();
  const coverageRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'coverage_regions');
  }, [firestore]);
  
  const { data: regions } = useCollection<Region>(coverageRef);

  const handleAdd = () => {
    if (!firestore) return;
    const id = crypto.randomUUID();
    const ref = collection(firestore, 'coverage_regions');
    setDocumentNonBlocking(doc(ref, id), {
      id,
      regionName: "New State/Region",
      cityNames: []
    }, { merge: true });
  };

  const updateRegion = (id: string, updates: Partial<Region>) => {
    if (!firestore) return;
    updateDocumentNonBlocking(doc(firestore, 'coverage_regions', id), updates);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between sticky top-20 z-10 bg-background/80 backdrop-blur py-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold">Coverage Network</h2>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">State & City Management</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="mr-2 h-4 w-4" /> Add State
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {regions?.map((region) => (
          <Card key={region.id} className="border-none shadow-lg overflow-hidden bg-card">
            <CardHeader className="bg-primary/5 pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 flex-1">
                  <MapPin className="h-4 w-4 text-primary" />
                  <Input
                    className="font-bold text-lg border-none p-0 focus-visible:ring-0 bg-transparent h-auto"
                    value={region.regionName}
                    onChange={(e) => updateRegion(region.id, { regionName: e.target.value })}
                  />
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={() => {
                    if (!firestore) return;
                    deleteDocumentNonBlocking(doc(firestore, 'coverage_regions', region.id));
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <Label className="text-xs font-bold uppercase text-muted-foreground mb-3 block">Cities Covered</Label>
              <CityManager 
                cities={region.cityNames || []} 
                onChange={(cities) => updateRegion(region.id, { cityNames: cities })} 
              />
            </CardContent>
          </Card>
        ))}
      </div>

      {regions?.length === 0 && (
        <div className="text-center py-20 border-2 border-dashed rounded-2xl bg-muted/20">
          <MapPin className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground font-medium">No regions found. Click "Add State" to expand your network.</p>
        </div>
      )}
    </div>
  );
}
