"use client";
import React, { useState } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: email || 'customer@etj.com', password: password || '12345' }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }

      login(data.user);
      
      if (data.user.role.toUpperCase() === 'ADMIN') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 px-4 pt-16">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070')] bg-cover bg-center opacity-5 max-h-[40vh] -z-10" />
      <Card className="w-full max-w-sm shadow-xl border-zinc-200">
        <CardHeader className="space-y-2 pb-6">
          <div className="mx-auto bg-blue-600 text-white rounded-md w-12 h-12 flex items-center justify-center font-bold text-xl mb-2">
            ETJ
          </div>
          <CardTitle className="text-2xl text-center font-bold">Platform Login</CardTitle>
          <p className="text-center text-sm text-zinc-500">Enter your credentials to access the EXIM platform</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && <div className="text-red-500 text-sm font-medium bg-red-50 p-2 rounded">{error}</div>}
          <div className="space-y-1">
            <label className="text-sm font-medium">Work Email</label>
            <Input 
              value={email} 
              onChange={e=>setEmail(e.target.value)} 
              placeholder="customer@etj.com or admin@etj.com" 
              className="mt-1"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Password</label>
            <Input 
              type="password"
              value={password} 
              onChange={e=>setPassword(e.target.value)} 
              placeholder="Enter any password for demo" 
              className="mt-1"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button 
            className="w-full h-11 bg-zinc-900 hover:bg-zinc-800 text-white" 
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? 'Authenticating...' : 'Secure Login'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
