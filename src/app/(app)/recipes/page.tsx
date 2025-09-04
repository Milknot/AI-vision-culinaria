
"use client";

import { useState } from 'react';
import { MoreHorizontal, PlusCircle } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';
import { AddRecipeForm, RecipeFormValues } from './add-recipe-form';

type Recipe = RecipeFormValues & {
  id: string;
  status: 'active' | 'inactive';
};

const initialRecipes: Recipe[] = [
  { id: 'REC001', name: 'Spaghetti Carbonara', category: 'Main Course', status: 'active' },
  { id: 'REC002', name: 'Bruschetta', category: 'Appetizer', status: 'active' },
  { id: 'REC003', name: 'Tiramisu', category: 'Dessert', status: 'inactive' },
  { id: 'REC004', name: 'Margherita Pizza', category: 'Main Course', status: 'active' },
  { id: 'REC005', name: 'Mojito', category: 'Drink', status: 'active' },
];

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleStatusChange = (recipeId: string, newStatus: boolean) => {
    setRecipes(prevRecipes =>
      prevRecipes.map(recipe =>
        recipe.id === recipeId
          ? { ...recipe, status: newStatus ? 'active' : 'inactive' }
          : recipe
      )
    );
  };

  const handleRecipeAdded = (newRecipe: RecipeFormValues) => {
    setRecipes(prev => [
        ...prev,
        {
            ...newRecipe,
            id: `REC${String(prev.length + 1).padStart(3, '0')}`,
            status: 'active'
        }
    ]);
    setIsDialogOpen(false);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <header>
          <h1 className="font-headline text-4xl font-bold">Recipe Management</h1>
          <p className="text-muted-foreground">
            Manage recipes, ingredients, and pricing with precision.
          </p>
        </header>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Recipe
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl">Create a New Recipe</DialogTitle>
              <DialogDescription>
                Define a new recipe with its name, description, image, and category.
              </DialogDescription>
            </DialogHeader>
            <div className="max-h-[80vh] overflow-y-auto p-1">
              <AddRecipeForm onRecipeAdded={handleRecipeAdded} />
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recipe Browser</CardTitle>
          <CardDescription>
            Browse, search, and manage all your restaurant's recipes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="w-[100px] text-center">Active</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recipes.map(recipe => (
                <TableRow key={recipe.id}>
                  <TableCell className="font-medium">{recipe.name}</TableCell>
                  <TableCell>{recipe.category}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={recipe.status === 'active' ? 'secondary' : 'outline'}>
                      {recipe.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Switch
                      checked={recipe.status === 'active'}
                      onCheckedChange={checked => handleStatusChange(recipe.id, checked)}
                      aria-label="Toggle recipe status"
                    />
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

    