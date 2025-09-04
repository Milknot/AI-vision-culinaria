
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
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
import { Upload } from "lucide-react";
import Image from "next/image";

const recipeSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  description: z.string().optional(),
  category: z.enum(["Appetizer", "Main Course", "Dessert", "Drink"]),
  imageUrl: z.string().url({ message: "Please enter a valid URL." }).optional(),
});

type RecipeFormValues = z.infer<typeof recipeSchema>;

interface AddRecipeFormProps {
    onRecipeAdded: (recipe: Omit<RecipeFormValues, 'imageUrl'> & { category: "Appetizer" | "Main Course" | "Dessert" | "Drink" }) => void;
}

export function AddRecipeForm({ onRecipeAdded }: AddRecipeFormProps) {
  const form = useForm<RecipeFormValues>({
    resolver: zodResolver(recipeSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  function onSubmit(data: RecipeFormValues) {
    onRecipeAdded(data);
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex gap-6">
            <div className="w-1/3">
                 <FormField
                    control={form.control}
                    name="imageUrl"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Image</FormLabel>
                        <FormControl>
                            <div className="relative flex aspect-square w-full cursor-pointer items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 text-muted-foreground transition-colors hover:bg-muted">
                            {field.value ? (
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
                            {/* This is a visually hidden input for the URL */}
                             <Input
                                type="text"
                                {...field}
                                className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
                                placeholder="Enter image URL"
                                // A real implementation would use a file input and upload handler
                             />
                            </div>
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                 />
                 <Input className="mt-2" placeholder="Or paste image URL" {...form.register('imageUrl')} />
            </div>
            <div className="w-2/3 space-y-4">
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
            </div>
        </div>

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
        
        <div className="flex justify-end">
          <Button type="submit">Save Recipe</Button>
        </div>
      </form>
    </Form>
  );
}
