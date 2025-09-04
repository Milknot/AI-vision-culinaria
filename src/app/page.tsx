import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChefHat } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Image
        src="https://picsum.photos/1920/1080"
        alt="A vibrant display of fresh ingredients"
        width={1920}
        height={1080}
        data-ai-hint="food ingredients"
        className="absolute inset-0 -z-10 h-full w-full object-cover brightness-50"
      />
      <div className="flex flex-1 items-center justify-center p-4">
        <Card className="w-full max-w-md bg-card/80 backdrop-blur-sm">
          <CardHeader className="items-center text-center">
            <div className="rounded-full bg-primary p-4 text-primary-foreground">
              <ChefHat className="h-12 w-12" />
            </div>
            <CardTitle className="pt-4 font-headline text-5xl">
              Visión Culinaria
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4 text-center">
            <p className="text-muted-foreground">
              The art of restaurant management, perfected. From order to inventory, we've got you covered.
            </p>
            <Button asChild size="lg" className="mt-4 w-full max-w-xs">
              <Link href="/dashboard">Enter the Kitchen</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
      <footer className="py-4 text-center text-sm text-white/50">
        &copy; {new Date().getFullYear()} Visión Culinaria. All rights reserved.
      </footer>
    </div>
  );
}
