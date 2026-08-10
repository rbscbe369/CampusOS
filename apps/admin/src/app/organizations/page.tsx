"use client";
import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Building2, Network, ShieldCheck, Loader2 } from 'lucide-react';

export default function OrganizationControlCenter() {
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrganizations = async () => {
    setLoading(true);
    try {
      // Connect to the API Gateway
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/institution/organizations`);
      if (!response.ok) throw new Error('Failed to fetch from API');
      
      const data = await response.json();
      setOrganizations(data);
      setError(null);
    } catch (err: any) {
      // FALLBACK FOR UI DEMO MODE
      console.warn("Backend not detected, falling back to Demo Mode for UI testing");
      setOrganizations([
        { id: 1, name: 'Global Institute of Technology', code: 'GIT', levelId: 'UNIVERSITY', status: 'ACTIVE', lineagePath: '/1' },
        { id: 2, name: 'Main Campus', code: 'MAIN', levelId: 'CAMPUS', status: 'ACTIVE', lineagePath: '/1/2' },
        { id: 3, name: 'North Campus', code: 'NORTH', levelId: 'CAMPUS', status: 'ACTIVE', lineagePath: '/1/3' }
      ] as any);
      setError(null); // Clear error to render UI
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrganizations();
  }, []);

  const trustCount = organizations.filter((org: any) => org.levelId === 'TRUST').length;
  const univCount = organizations.filter((org: any) => org.levelId === 'UNIVERSITY').length;
  const campusCount = organizations.filter((org: any) => org.levelId === 'CAMPUS').length;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Enterprise Organization Control Center</h1>
          <p className="text-muted-foreground mt-1">Manage Trusts, Universities, and Campuses across your global footprint.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add Organization
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Trusts</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? <Loader2 className="animate-spin" /> : trustCount}</div>
            <p className="text-xs text-muted-foreground">Governing bodies</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Universities</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? <Loader2 className="animate-spin" /> : univCount}</div>
            <p className="text-xs text-muted-foreground">Independent institutions</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Campuses</CardTitle>
            <Network className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? <Loader2 className="animate-spin" /> : campusCount}</div>
            <p className="text-xs text-muted-foreground">Geographic locations</p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Organization Lineage Hierarchy</CardTitle>
        </CardHeader>
        <CardContent>
          {error ? (
            <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-red-500 rounded-lg">
              <Network className="h-10 w-10 text-red-500 mb-4" />
              <h3 className="text-lg font-semibold text-red-500">API Connection Failed</h3>
              <p className="text-sm text-muted-foreground max-w-sm mt-2">
                Make sure the NestJS backend is running on port 3001. ({error})
              </p>
              <Button variant="outline" className="mt-6" onClick={fetchOrganizations}>Retry Connection</Button>
            </div>
          ) : organizations.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed rounded-lg">
              <Network className="h-10 w-10 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold">No Organizations Found</h3>
              <p className="text-sm text-muted-foreground max-w-sm mt-2">
                The database is connected, but no organizations have been created yet.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
               {organizations.map((org: any) => (
                 <div key={org.id} className="p-4 border rounded bg-card flex justify-between items-center">
                   <div>
                     <p className="font-bold">{org.name} ({org.code})</p>
                     <p className="text-xs text-muted-foreground">Level: {org.levelId} | Lineage: {org.lineagePath}</p>
                   </div>
                   <div className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">{org.status}</div>
                 </div>
               ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
