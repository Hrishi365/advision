'use client';

import { useState, useEffect } from 'react';
import { useFirestore, useDoc, useMemoFirebase, setDocumentNonBlocking } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Save } from 'lucide-react';

/**
 * @fileOverview Editor for primary agency contact details listening to 'contact' collection.
 */
export default function ContactEditor() {
  const firestore = useFirestore();
  const contactRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'contact', 'main');
  }, [firestore]);
  
  const { data: contactData } = useDoc(contactRef);

  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (contactData) {
      setAddress(contactData.address || '');
      setPhone(contactData.phoneNumber || '');
      setEmail(contactData.emailAddress || '');
    }
  }, [contactData]);

  const handleSave = () => {
    if (!contactRef) return;
    setDocumentNonBlocking(contactRef, {
      id: 'main',
      address,
      phoneNumber: phone,
      emailAddress: email
    }, { merge: true });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label>Registered Office Address</Label>
            <Textarea value={address} onChange={(e) => setAddress(e.target.value)} rows={3} />
          </div>
          <div className="grid gap-2">
            <Label>Primary Phone</Label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label>Email Address</Label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleSave} className="w-full">
            <Save className="mr-2 h-4 w-4" /> Save Contact Details
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
