import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Building2, Plus, Search, MapPin, MoreVertical } from 'lucide-react';
import Link from 'next/link';

export default function InstitutionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Institutions</h2>
          <p className="text-muted-foreground">Manage all registered institutions across the network.</p>
        </div>
        <Link href="/dashboard/institutions/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Add Institution
          </Button>
        </Link>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search institutions..." className="pl-8" />
        </div>
        <Button variant="outline">Filter</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          { name: 'Springfield High', code: 'SHS-01', location: 'Springfield, IL', status: 'Active', campuses: 2 },
          { name: 'Tech University', code: 'TECH-U', location: 'San Francisco, CA', status: 'Active', campuses: 4 },
          { name: 'Global Academy', code: 'GLB-A', location: 'New York, NY', status: 'Inactive', campuses: 1 },
        ].map((inst, i) => (
          <Card key={i} className="flex flex-col">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <div className="space-y-1">
                <CardTitle className="text-base">{inst.name}</CardTitle>
                <CardDescription>{inst.code}</CardDescription>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="flex items-center text-sm text-muted-foreground mb-4">
                <MapPin className="mr-1 h-3 w-3" />
                {inst.location}
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center">
                  <Building2 className="mr-2 h-4 w-4 text-muted-foreground" />
                  {inst.campuses} {inst.campuses === 1 ? 'Campus' : 'Campuses'}
                </span>
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  inst.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {inst.status}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
