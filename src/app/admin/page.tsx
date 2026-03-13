'use client';

import { useUser, useDoc, useMemoFirebase, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import Login from '@/components/admin/Login';
import Dashboard from '@/components/admin/Dashboard';
import { Loader2 } from 'lucide-react';
import { useEffect } from 'react';
import { initializeFirestore } from '@/lib/initFirestore';

/**
 * @fileOverview The root page for the admin portal.
 * Handles authentication state, authorization checks, and CMS initialization.
 */
export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  // Run the Firestore initializer once when the database is available
  useEffect(() => {
    if (firestore) {
      initializeFirestore(firestore).catch(err => {
        console.error("Failed to initialize Firestore collections:", err);
      });
    }
  }, [firestore]);

  // Check if user has admin role in the roles_admin collection
  const adminRoleRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'roles_admin', user.uid);
  }, [firestore, user]);

  const { data: adminRole, isLoading: isAdminRoleLoading } = useDoc(adminRoleRef);

  // Show loading state while checking auth and roles
  if (isUserLoading || (user && isAdminRoleLoading)) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // If not signed in, show the login component
  if (!user) {
    return <Login />;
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
