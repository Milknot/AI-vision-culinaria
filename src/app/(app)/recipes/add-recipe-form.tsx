
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle, Trash2, Upload } from "lucide-react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const recipeSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  description: z.string().optional(),
  category: z.enum(["Appetizer", "Main Course", "Dessert", "Drink"]),
  imageUrl: z.string().url({ message: "Please enter a valid URL." }).optional(),
  ingredients: z.array(z.object({ name: z.string().min(1, "Ingredient name is required.") })).optional(),
  complements: z.array(z.object({ name: z.string().min(1, "Complement name is required.") })).optional(),
  sizes: z.array(z.object({
    name: z.string().min(1, "Size name is required."),
    price: z.coerce.number().min(0, "Price must be a positive number."),
    portionsPerRecipe: z.coerce.number().min(0, "Portions must be a positive number."),
  })).optional(),
});

export type RecipeFormValues = z.infer<typeof recipeSchema>;

// Mock data from inventory to simulate autocomplete
const mockInventoryItems = [
    { id: "ITEM001", name: "Spaghetti Pasta" },
    { id: "ITEM002", name: "Pancetta" },
    { id: "ITEM003", name: "Eggs (dozen)" },
    { id: "ITEM004", name: "Parmesan Cheese (kg)" },
    { id: "ITEM005", name: "Tomatoes (kg)" },
    { id: "ITEM006", name: "Pizza Dough Ball" },
    { id: "COMP001", name: "Extra Cheese" },
    { id: "COMP002", name: "Spicy Sauce" },
];


interface AddRecipeFormProps {
    onRecipeSaved: (recipe: RecipeFormValues) => void;
    initialData?: RecipeFormValues | null;
}

export function AddRecipeForm({ onRecipeSaved, initialData }: AddRecipeFormProps) {
  const form = useForm<RecipeFormValues>({
    resolver: zodResolver(recipeSchema),
    defaultValues: initialData || {
      name: "",
      description: "",
      ingredients: [{ name: "" }],
      complements: [{ name: "" }],
      sizes: [{ name: "", price: 0, portionsPerRecipe: 1 }],
    },
  });

  const { fields: ingredients, append: appendIngredient, remove: removeIngredient } = useFieldArray({
    control: form.control,
    name: "ingredients",
  });

  const { fields: complements, append: appendComplement, remove: removeComplement } = useFieldArray({
    control: form.control,
    name: "complements",
  });

  const { fields: sizes, append: appendSize, remove: removeSize } = useFieldArray({
    control: form.control,
    name: "sizes",
  });


  function onSubmit(data: RecipeFormValues) {
    onRecipeSaved(data);
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex flex-col gap-6 lg:flex-row">
            <div className="w-full space-y-2 lg:w-1/3">
                 <FormField
                    control={form.control}
                    name="imageUrl"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Image</FormLabel>
                        <FormControl>
                            <div className="relative flex aspect-square w-full cursor-pointer items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 text-muted-foreground transition-colors hover:bg-muted">
                            {field.value && !form.formState.errors.imageUrl ? (
                                <Image
                                    src={field.value}
                                    alt="Recipe image"
                                    fill
                                    className="object-cover rounded-lg"
                                />
                            ) : (
                                <div className="flex flex-col items-center gap-2">
                                    <Upload className="h-8 w-8" />
                                    <span>Upload Image</span>
                                </div>
                            )}
                             <Input
                                type="text"
                                {...field}
                                className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
                                placeholder="Enter image URL"
                             />
                            </div>
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                 />
                 <Input placeholder="Or paste image URL" {...form.register('imageUrl')} />
            </div>
            <div className="w-full space-y-4 lg:w-2/3">
                <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Recipe Name</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g. Spaghetti Carbonara" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="Appetizer">Appetizer</SelectItem>
                        <SelectItem value="Main Course">Main Course</SelectItem>
                        <SelectItem value="Dessert">Dessert</SelectItem>
                        <SelectItem value="Drink">Drink</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                            <Textarea
                            placeholder="A short description of the recipe..."
                            className="resize-none"
                            {...field}
                            />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        </div>

        <Separator />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Core Ingredients</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {ingredients.map((field, index) => (
                         <div key={field.id} className="flex items-center gap-2">
                            <FormField
                                control={form.control}
                                name={`ingredients.${index}.name`}
                                render={({ field }) => (
                                    <FormItem className="flex-1">
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select an ingredient" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {mockInventoryItems.map(item => (
                                                    <SelectItem key={item.id} value={item.name}>{item.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <Button type="button" variant="ghost" size="icon" onClick={() => removeIngredient(index)} disabled={ingredients.length <= 1}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                         </div>
                    ))}
                    <Button type="button" variant="outline" size="sm" onClick={() => appendIngredient({ name: '' })}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Ingredient
                    </Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Optional Complements</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {complements.map((field, index) => (
                         <div key={field.id} className="flex items-center gap-2">
                             <FormField
                                control={form.control}
                                name={`complements.${index}.name`}
                                render={({ field }) => (
                                    <FormItem className="flex-1">
                                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a complement" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {mockInventoryItems.map(item => (
                                                    <SelectItem key={item.id} value={item.name}>{item.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <Button type="button" variant="ghost" size="icon" onClick={() => removeComplement(index)} disabled={complements.length <= 1}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                         </div>
                    ))}
                    <Button type="button" variant="outline" size="sm" onClick={() => appendComplement({ name: '' })}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Complement
                    </Button>
                </CardContent>
            </Card>
        </div>
        
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Saleable Sizes</CardTitle>
                <FormDescription>Define different sizes, prices, and portion calculations for this recipe.</FormDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 {sizes.map((field, index) => (
                    <div key={field.id} className="grid grid-cols-1 items-start gap-4 rounded-md border p-4 md:grid-cols-4 md:gap-2">
                        <FormField
                            control={form.control}
                            name={`sizes.${index}.name`}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Size Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g. Regular" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name={`sizes.${index}.price`}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Price</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="e.g. 12.50" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name={`sizes.${index}.portionsPerRecipe`}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Portions per Recipe</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="e.g. 1" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <div className="flex h-full items-center justify-end md:col-span-1 md:mt-6">
                            <Button type="button" variant="ghost" size="icon" onClick={() => removeSize(index)} disabled={sizes.length <= 1}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={() => appendSize({ name: '', price: 0, portionsPerRecipe: 1 })}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Size
                </Button>
            </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit">Save Recipe</Button>
        </div>
      </form>
    </Form>
  );
}

    