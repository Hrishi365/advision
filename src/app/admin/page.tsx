'use client';

import { useUser, useDoc, useMemoFirebase, useFirestore, useCollection } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import Login from '@/components/admin/Login';
import Register from '@/components/admin/Register';
import Dashboard from '@/components/admin/Dashboard';
import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { initializeFirestore } from '@/lib/initFirestore';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Logo from '@/components/layout/Logo';

/**
 * @fileOverview The root page for the admin portal.
 * Handles authentication state, authorization checks, and conditional registration.
 */
export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const [isInitializing, setIsInitializing] = useState(true);

  // Check if any admin exists to determine if registration should be allowed
  const allAdminsRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'roles_admin');
  }, [firestore]);
  
  const { data: allAdminRoles, isLoading: isAllAdminsLoading } = useCollection(allAdminsRef);

  // Run the Firestore initializer only when an authorized user is present
  useEffect(() => {
    if (firestore && user) {
      initializeFirestore(firestore).finally(() => {
        setIsInitializing(false);
      });
    } else {
      setIsInitializing(false);
    }
  }, [firestore, user]);

  // Check if current user has admin role
  const adminRoleRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'roles_admin', user.uid);
  }, [firestore, user]);

  const { data: adminRole, isLoading: isAdminRoleLoading } = useDoc(adminRoleRef);

  // Show loading state while checking auth, roles, and initializing
  if (isUserLoading || isInitializing || isAllAdminsLoading || (user && isAdminRoleLoading)) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // If not signed in, show Auth UI
  if (!user) {
    const adminExists = allAdminRoles && allAdminRoles.length > 0;

    return (
      <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
        <div className="w-full max-w-md space-y-8">
          <div className="flex flex-col items-center gap-4">
            <Logo />
            <div className="text-center">
              <h1 className="text-2xl font-bold">Admin Portal</h1>
              <p className="text-muted-foreground text-sm">Manage your billboard campaigns</p>
            </div>
          </div>

          {!adminExists ? (
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="register">Register First Admin</TabsTrigger>
              </TabsList>
              <TabsContent value="login">
                <Login isSubcomponent />
              </TabsContent>
              <TabsContent value="register">
                <Register />
              </TabsContent>
            </Tabs>
          ) : (
            <Login />
          )}
        </div>
      </div>
    );
  }

  // If signed in but no admin role document found
  if (!adminRole) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-background p-4 text-center">
        <h1 className="text-2xl font-bold text-destructive mb-2">Access Denied</h1>
        <p className="text-muted-foreground">You do not have administrative privileges.</p>
        <p className="text-xs text-muted-foreground mt-4 font-mono bg-muted p-2 rounded">
          Your UID: {user.uid}
        </p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 text-primary underline"
        >
          Try Logging in again
        </button>
      </div>
    );
  }

  // Successfully authenticated and authorized
  return <Dashboard />;
}
