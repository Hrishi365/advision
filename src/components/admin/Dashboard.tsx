'use client';

import { useState } from 'react';
import { useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { LogOut, ImageIcon, Briefcase, Map, Contact, Globe, Eye, Edit3 } from 'lucide-react';
import Logo from '@/components/layout/Logo';
import HeroEditor from './HeroEditor';
import SolutionsEditor from './SolutionsEditor';
import MediaEditor from './MediaEditor';
import CoverageEditor from './CoverageEditor';
import ContactEditor from './ContactEditor';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

// Live Preview Components
import Hero from '@/components/sections/Hero';
import Solutions from '@/components/sections/Solutions';
import Media from '@/components/sections/Media';
import Coverage from '@/components/sections/Coverage';
import ContactSection from '@/components/sections/Contact';

/**
 * @fileOverview The high-end management interface for the Visual CMS.
 */
export default function Dashboard() {
  const auth = useAuth();
  const [activeTab, setActiveTab] = useState('hero');
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur shadow-sm">
        <div className="container flex h-16 items-center justify-between px-4 sm:px-6">
          <Logo />
          
          <div className="flex items-center gap-6">
            <div className="flex items-center space-x-2 bg-muted/50 p-2 rounded-lg border">
              <Label htmlFor="preview-mode" className="text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                {isPreviewMode ? <Eye className="h-3 w-3 text-primary" /> : <Edit3 className="h-3 w-3 text-muted-foreground" />}
                {isPreviewMode ? 'Live Preview' : 'Visual Edit'}
              </Label>
              <Switch 
                id="preview-mode" 
                checked={isPreviewMode} 
                onCheckedChange={setIsPreviewMode} 
              />
            </div>

            <Button variant="ghost" size="sm" onClick={() => signOut(auth)}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 container py-8 px-4 sm:px-6">
        <div className="flex flex-col gap-8">
          {!isPreviewMode && (
            <div className="space-y-1">
              <h1 className="text-3xl font-bold tracking-tight">Visual CMS</h1>
              <p className="text-muted-foreground">Manage billboard content, inventory, and coverage regions in real-time.</p>
            </div>
          )}

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            {!isPreviewMode && (
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto gap-2 bg-transparent p-0">
                <TabsTrigger value="hero" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border shadow-sm">
                  <ImageIcon className="mr-2 h-4 w-4" /> Hero
                </TabsTrigger>
                <TabsTrigger value="solutions" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border shadow-sm">
                  <Briefcase className="mr-2 h-4 w-4" /> Deliverables
                </TabsTrigger>
                <TabsTrigger value="media" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border shadow-sm">
                  <Globe className="mr-2 h-4 w-4" /> Inventory
                </TabsTrigger>
                <TabsTrigger value="coverage" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border shadow-sm">
                  <Map className="mr-2 h-4 w-4" /> Coverage
                </TabsTrigger>
                <TabsTrigger value="contact" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border shadow-sm">
                  <Contact className="mr-2 h-4 w-4" /> Contact
                </TabsTrigger>
              </TabsList>
            )}

            <TabsContent value="hero" className="mt-0 border-none p-0 focus-visible:ring-0">
              {isPreviewMode ? <div className="rounded-2xl overflow-hidden shadow-2xl"><Hero /></div> : <HeroEditor />}
            </TabsContent>
            <TabsContent value="solutions" className="mt-0 border-none p-0 focus-visible:ring-0">
              {isPreviewMode ? <Solutions /> : <SolutionsEditor />}
            </TabsContent>
            <TabsContent value="media" className="mt-0 border-none p-0 focus-visible:ring-0">
              {isPreviewMode ? <Media /> : <MediaEditor />}
            </TabsContent>
            <TabsContent value="coverage" className="mt-0 border-none p-0 focus-visible:ring-0">
              {isPreviewMode ? <Coverage /> : <CoverageEditor />}
            </TabsContent>
            <TabsContent value="contact" className="mt-0 border-none p-0 focus-visible:ring-0">
              {isPreviewMode ? <ContactSection /> : <ContactEditor />}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}