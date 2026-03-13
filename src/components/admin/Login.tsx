
'use client';

import { useState } from 'react';
import { useAuth, initiateEmailSignIn } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import Logo from '@/components/layout/Logo';
import { cn } from '@/lib/utils';

interface LoginProps {
  isSubcomponent?: boolean;
}

/**
 * @fileOverview Login component for the Admin Portal.
 */
export default function Login({ isSubcomponent = false }: LoginProps) {
  const auth = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    initiateEmailSignIn(auth, email, password);
    // Success/Failure is handled by the useUser hook in the parent page
  };

  const formContent = (
    <>
      <CardHeader className={cn(isSubcomponent ? "px-0 pt-0" : "space-y-4 items-center pb-8")}>
        {!isSubcomponent && <Logo />}
        <div className={cn(!isSubcomponent && "text-center")}>
          <CardTitle className="text-2xl font-bold">Admin Login</CardTitle>
          <CardDescription>Sign in to manage your website content</CardDescription>
        </div>
      </CardHeader>
      <form onSubmit={handleLogin}>
        <CardContent className={cn("space-y-4", isSubcomponent && "px-0")}>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@amcom.co.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </CardContent>
        <CardFooter className={cn(isSubcomponent && "px-0 pb-0")}>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Sign In'}
          </Button>
        </CardFooter>
      </form>
    </>
  );

  if (isSubcomponent) {
    return (
      <Card className="border-none shadow-none bg-transparent">
        {formContent}
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md shadow-xl border-none">
      {formContent}
    </Card>
  );
}
