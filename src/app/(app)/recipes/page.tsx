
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
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';


type Recipe = RecipeFormValues & {
  id: string;
  status: 'active' | 'inactive';
};

const initialRecipes: Recipe[] = [
  { id: 'REC001', name: 'Spaghetti Carbonara', category: 'Main Course', status: 'active', ingredients: [{name: 'Spaghetti Pasta'}, {name: 'Pancetta'}, {name: 'Eggs (dozen)'}], sizes: [{name: 'Regular', price: 15.99, portionsPerRecipe: 1}] },
  { id: 'REC002', name: 'Bruschetta', category: 'Appetizer', status: 'active', ingredients: [{name: 'Tomatoes (kg)'}], sizes: [{name: 'Standard', price: 8.50, portionsPerRecipe: 1}] },
  { id: 'REC003', name: 'Tiramisu', category: 'Dessert', status: 'inactive', ingredients: [{name: 'Eggs (dozen)'}], sizes: [{name: 'Slice', price: 7.00, portionsPerRecipe: 1}] },
  { id: 'REC004', name: 'Margherita Pizza', category: 'Main Course', status: 'active', ingredients: [{name: 'Pizza Dough Ball'}, {name: 'Tomatoes (kg)'}], sizes: [{name: '12-inch', price: 12.00, portionsPerRecipe: 1}] },
  { id: 'REC005', name: 'Mojito', category: 'Drink', status: 'active', ingredients: [], sizes: [{name: 'Glass', price: 9.50, portionsPerRecipe: 1}] },
];

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
  const [dialogMode, setDialogMode] = useState<'add' | 'edit' | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const handleStatusChange = (recipeId: string, newStatus: boolean) => {
    setRecipes(prevRecipes =>
      prevRecipes.map(recipe =>
        recipe.id === recipeId
          ? { ...recipe, status: newStatus ? 'active' : 'inactive' }
          : recipe
      )
    );
  };

  const handleRecipeSaved = (recipeData: RecipeFormValues) => {
    if (dialogMode === 'edit' && selectedRecipe) {
        setRecipes(prev => prev.map(rec => rec.id === selectedRecipe.id ? { ...selectedRecipe, ...recipeData } : rec));
    } else {
        setRecipes(prev => [
            ...prev,
            {
                ...recipeData,
                id: `REC${String(prev.length + 1).padStart(3, '0')}`,
                status: 'active'
            }
        ]);
    }
    setDialogMode(null);
    setSelectedRecipe(null);
  }
  
  const handleAddClick = () => {
    setSelectedRecipe(null);
    setDialogMode('add');
  }

  const handleEditClick = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setDialogMode('edit');
  }

  const handleDeleteRecipe = (recipeId: string) => {
    setRecipes(prev => prev.filter(rec => rec.id !== recipeId));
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
        <Button onClick={handleAddClick}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Recipe
        </Button>
      </div>
      <Dialog open={dialogMode !== null} onOpenChange={(isOpen) => !isOpen && setDialogMode(null)}>
        <DialogContent className="max-w-4xl">
            <DialogHeader>
            <DialogTitle className="font-headline text-2xl">
                {dialogMode === 'edit' ? 'Edit Recipe' : 'Create a New Recipe'}
            </DialogTitle>
            <DialogDescription>
                {dialogMode === 'edit' ? 'Update the details for this recipe.' : 'Define a new recipe with its name, description, image, and category.'}
            </DialogDescription>
            </DialogHeader>
            <div className="max-h-[80vh] overflow-y-auto p-1">
                {dialogMode && (
                    <AddRecipeForm
                        key={selectedRecipe?.id || 'add-form'}
                        onRecipeSaved={handleRecipeSaved}
                        initialData={selectedRecipe}
                    />
                )}
            </div>
        </DialogContent>
      </Dialog>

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
                    <AlertDialog>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleEditClick(recipe)}>Edit</DropdownMenuItem>
                           <AlertDialogTrigger asChild>
                            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                          </AlertDialogTrigger>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <AlertDialogContent>
                          <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                              This action cannot be undone. This will permanently delete the recipe for {recipe.name}.
                          </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDeleteRecipe(recipe.id)}>Delete</AlertDialogAction>
                          </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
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
