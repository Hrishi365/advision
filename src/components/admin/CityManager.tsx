'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { X, Plus, Edit2, Check } from 'lucide-react';

interface CityManagerProps {
  cities: string[];
  onChange: (cities: string[]) => void;
}

export default function CityManager({ cities, onChange }: CityManagerProps) {
  const [newCity, setNewCity] = useState('');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingValue, setEditingValue] = useState('');

  const handleAdd = () => {
    if (!newCity.trim()) return;
    onChange([...cities, newCity.trim()]);
    setNewCity('');
  };

  const handleRemove = (index: number) => {
    onChange(cities.filter((_, i) => i !== index));
  };

  const startEditing = (index: number) => {
    setEditingIndex(index);
    setEditingValue(cities[index]);
  };

  const saveEdit = () => {
    if (editingIndex === null) return;
    const updated = [...cities];
    updated[editingIndex] = editingValue.trim();
    onChange(updated.filter(Boolean));
    setEditingIndex(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 min-h-[40px] p-3 border rounded-lg bg-muted/30">
        {cities.map((city, index) => (
          <Badge key={index} variant="secondary" className="flex items-center gap-1 py-1 px-2 group">
            {editingIndex === index ? (
              <Input
                className="h-6 min-w-[80px] p-1 text-xs border-none focus-visible:ring-0"
                value={editingValue}
                onChange={(e) => setEditingValue(e.target.value)}
                onBlur={saveEdit}
                onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                autoFocus
              />
            ) : (
              <span className="cursor-pointer" onClick={() => startEditing(index)}>{city}</span>
            )}
            <button 
              onClick={() => handleRemove(index)}
              className="text-muted-foreground hover:text-destructive transition-colors ml-1"
            >
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}
        {cities.length === 0 && <span className="text-xs text-muted-foreground italic">No cities added yet</span>}
      </div>

      <div className="flex gap-2">
        <Input 
          placeholder="Add city name..." 
          value={newCity}
          onChange={(e) => setNewCity(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          className="max-w-[200px]"
        />
        <Button size="sm" variant="secondary" onClick={handleAdd}>
          <Plus className="h-4 w-4 mr-1" /> Add
        </Button>
      </div>
    </div>
  );
}