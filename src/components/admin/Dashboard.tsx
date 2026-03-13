'use client';

import { useState } from 'react';
import { useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { LogOut, ImageIcon, Briefcase, Map, Contact, Globe } from 'lucide-react';
import Logo from '@/components/layout/Logo';
import HeroEditor from './HeroEditor';
import SolutionsEditor from './SolutionsEditor';
import MediaEditor from './MediaEditor';
import CoverageEditor from './CoverageEditor';
import ContactEditor from './ContactEditor';

/**
 * @fileOverview The main management interface for the CMS.
 */
export default function Dashboard() {
  const auth = useAuth();
  const [activeTab, setActiveTab] = useState('hero');

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between px-4 sm:px-6">
          <Logo />
          <div className="flex items-center gap-4">
            <span className="hidden md:inline-block text-sm text-muted-foreground">Admin Session</span>
            <Button variant="ghost" size="sm" onClick={() => signOut(auth)}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 container py-8 px-4 sm:px-6">
        <div className="flex flex-col gap-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Content Management</h1>
            <p className="text-muted-foreground">Update your website content in real-time.</p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto gap-2 bg-transparent p-0">
              <TabsTrigger value="hero" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border">
                <ImageIcon className="mr-2 h-4 w-4" /> Hero
              </TabsTrigger>
              <TabsTrigger value="solutions" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border">
                <Briefcase className="mr-2 h-4 w-4" /> Deliverables
              </TabsTrigger>
              <TabsTrigger value="media" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border">
                <Globe className="mr-2 h-4 w-4" /> Inventory
              </TabsTrigger>
              <TabsTrigger value="coverage" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border">
                <Map className="mr-2 h-4 w-4" /> Coverage
              </TabsTrigger>
              <TabsTrigger value="contact" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border">
                <Contact className="mr-2 h-4 w-4" /> Contact
              </TabsTrigger>
            </TabsList>

            <TabsContent value="hero" className="mt-0 border-none p-0 focus-visible:ring-0">
              <HeroEditor />
            </TabsContent>
            <TabsContent value="solutions" className="mt-0 border-none p-0 focus-visible:ring-0">
              <SolutionsEditor />
            </TabsContent>
            <TabsContent value="media" className="mt-0 border-none p-0 focus-visible:ring-0">
              <MediaEditor />
            </TabsContent>
            <TabsContent value="coverage" className="mt-0 border-none p-0 focus-visible:ring-0">
              <CoverageEditor />
            </TabsContent>
            <TabsContent value="contact" className="mt-0 border-none p-0 focus-visible:ring-0">
              <ContactEditor />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
