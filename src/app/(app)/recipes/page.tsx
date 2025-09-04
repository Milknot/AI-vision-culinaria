import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookHeart } from "lucide-react";

export default function RecipesPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-4xl font-bold">Recipe Management</h1>
        <p className="text-muted-foreground">Manage recipes, ingredients, and pricing with precision.</p>
      </header>
      <Card className="flex flex-1 flex-col items-center justify-center border-dashed py-24">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 rounded-full bg-secondary p-4">
            <BookHeart className="h-12 w-12 text-muted-foreground" />
          </div>
          <CardTitle className="font-headline text-2xl">Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Our detailed recipe management module is being cooked up.</p>
        </CardContent>
      </Card>
    </div>
  );
}
