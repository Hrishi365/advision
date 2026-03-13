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
 * @fileOverview Editor for Coverage areas and city lists.
 */
export default function CoverageEditor() {
  const firestore = useFirestore();
  const coverageRef = useMemoFirebase(() => collection(firestore, 'coverageAreas'), [firestore]);
  const { data: areas } = useCollection(coverageRef);

  const [region, setRegion] = useState('');
  const [citiesInput, setCitiesInput] = useState('');

  const handleAdd = () => {
    if (!region || !citiesInput) return;
    const id = crypto.randomUUID();
    const cityNames = citiesInput.split(',').map(s => s.trim()).filter(Boolean);
    setDocumentNonBlocking(doc(coverageRef, id), {
      id,
      regionName: region,
      cityNames
    }, { merge: true });
    setRegion('');
    setCitiesInput('');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Manage Coverage Regions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label>Region/State Name</Label>
            <Input value={region} onChange={(e) => setRegion(e.target.value)} placeholder="Assam" />
          </div>
          <div className="grid gap-2">
            <Label>Cities (comma separated)</Label>
            <Input value={citiesInput} onChange={(e) => setCitiesInput(e.target.value)} placeholder="Guwahati, Dibrugarh, Silchar" />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleAdd} className="w-full">
            <Plus className="mr-2 h-4 w-4" /> Add Coverage Area
          </Button>
        </CardFooter>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {areas?.map((item) => (
          <Card key={item.id}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">{item.regionName}</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => deleteDocumentNonBlocking(doc(coverageRef, item.id))}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {item.cityNames.map((city: string) => (
                  <span key={city} className="bg-muted px-2 py-1 rounded text-xs">{city}</span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
