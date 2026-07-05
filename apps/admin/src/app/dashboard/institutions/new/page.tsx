'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Building, MapPin, Settings, CheckCircle2 } from 'lucide-react';

const steps = [
  { id: 'basic', name: 'Basic Details', icon: Building },
  { id: 'contact', name: 'Contact & Address', icon: MapPin },
  { id: 'settings', name: 'Branding', icon: Settings },
  { id: 'review', name: 'Review', icon: CheckCircle2 },
];

export default function NewInstitutionWizard() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    type: 'SCHOOL',
    email: '',
    phone: '',
    address: '',
    city: ''
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(s => s + 1);
    } else {
      submitForm();
    }
  };

  const submitForm = async () => {
    setLoading(true);
    // Simulate API save
    setTimeout(() => {
      toast.success('Institution created successfully!');
      router.push('/dashboard/institutions');
    }, 1000);
  };

  return (
    <div className="max-w-3xl mx-auto py-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight">Onboard New Institution</h2>
        <p className="text-muted-foreground">Follow the wizard to set up a new tenant in CampusOS.</p>
      </div>

      {/* Stepper */}
      <nav aria-label="Progress">
        <ol role="list" className="flex items-center justify-between mb-8">
          {steps.map((step, stepIdx) => (
            <li key={step.name} className={`relative pr-8 sm:pr-20 ${stepIdx === steps.length - 1 ? 'pr-0' : ''}`}>
              <div className="flex items-center">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 ${
                  stepIdx <= currentStep ? 'bg-primary border-primary text-primary-foreground' : 'bg-white border-gray-300 text-gray-500'
                }`}>
                  <step.icon className="h-4 w-4" />
                </div>
                <div className="hidden sm:block ml-4 text-sm font-medium">
                  {step.name}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </nav>

      <Card>
        <CardHeader>
          <CardTitle>{steps[currentStep].name}</CardTitle>
          <CardDescription>Provide the necessary information for this step.</CardDescription>
        </CardHeader>
        <CardContent>
          {currentStep === 0 && (
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Institution Name</Label>
                <Input id="name" placeholder="e.g. Springfield High School" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="code">Institution Code (Unique)</Label>
                <Input id="code" placeholder="e.g. SHS-01" value={formData.code} onChange={e => setFormData({...formData, code: e.target.value})} />
              </div>
            </div>
          )}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Official Email</Label>
                  <Input id="email" type="email" placeholder="contact@school.edu" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="+1..." value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="123 Main St" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" placeholder="Springfield" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
              </div>
            </div>
          )}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="p-4 border border-dashed rounded-lg text-center text-muted-foreground">
                <p>Upload Institution Logo (Optional)</p>
              </div>
            </div>
          )}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
                <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm font-medium text-muted-foreground">Name</dt>
                    <dd className="mt-1 text-sm">{formData.name || '-'}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-muted-foreground">Code</dt>
                    <dd className="mt-1 text-sm">{formData.code || '-'}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-muted-foreground">Email</dt>
                    <dd className="mt-1 text-sm">{formData.email || '-'}</dd>
                  </div>
                </dl>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between border-t p-6">
          <Button variant="outline" onClick={() => setCurrentStep(s => s - 1)} disabled={currentStep === 0}>
            Back
          </Button>
          <Button onClick={handleNext} disabled={loading}>
            {loading ? 'Saving...' : currentStep === steps.length - 1 ? 'Finish Onboarding' : 'Continue'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
