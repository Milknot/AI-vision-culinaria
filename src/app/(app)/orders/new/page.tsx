
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Plus, Minus, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';

// Mock data, to be replaced with data from recipes
const mockRecipes = [
  { id: 'REC001', name: 'Spaghetti Carbonara', category: 'Main Course', price: 15.99, imageUrl: 'https://picsum.photos/200/200?food=1' },
  { id: 'REC002', name: 'Bruschetta', category: 'Appetizer', price: 8.50, imageUrl: 'https://picsum.photos/200/200?food=2' },
  { id: 'REC003', name: 'Tiramisu', category: 'Dessert', price: 7.00, imageUrl: 'https://picsum.photos/200/200?food=3' },
  { id: 'REC004', name: 'Margherita Pizza', category: 'Main Course', price: 12.00, imageUrl: 'https://picsum.photos/200/200?food=4' },
  { id: 'REC005', name: 'Mojito', category: 'Drink', price: 9.50, imageUrl: 'https://picsum.photos/200/200?drink=1' },
  { id: 'REC006', name: 'Caesar Salad', category: 'Appetizer', price: 10.00, imageUrl: 'https://picsum.photos/200/200?food=5' },
  { id: 'REC007', name: 'Still Water', category: 'Drink', price: 2.50, imageUrl: 'https://picsum.photos/200/200?drink=2' }
];

type OrderItem = {
    id: string;
    name: string;
    price: number;
    quantity: number;
};

const categories = ['Main Course', 'Appetizer', 'Dessert', 'Drink'];

const initialTables = {
    '1': { id: 1, top: 40, left: 80, shape: 'square', status: 'available' },
    '2': { id: 2, top: 180, left: 50, shape: 'circle', status: 'occupied' },
    '3': { id: 3, top: 40, left: 280, shape: 'circle', status: 'available' },
    '4': { id: 4, top: 180, left: 250, shape: 'square', status: 'available' },
};


function FinalizeOrderDialog({ onOrderSubmitted }: { onOrderSubmitted: () => void }) {
    const [selectedTable, setSelectedTable] = useState<number | null>(null);

    const getStatusColor = (status: string) => {
        switch(status) {
            case 'available': return 'border-green-500 bg-green-500/10 hover:bg-green-500/20';
            case 'occupied': return 'border-yellow-500 bg-yellow-500/10 cursor-not-allowed opacity-50';
            default: return 'border-primary bg-card';
        }
    }
    
    return (
        <DialogContent className="max-w-3xl">
            <DialogHeader>
                <DialogTitle>Finalize Order</DialogTitle>
                <DialogDescription>Select a table and add any notes for the kitchen.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                <div className="space-y-4">
                    <Label className="font-semibold">Select Table</Label>
                    <div className="relative h-96 w-full rounded-lg border-2 border-dashed p-4">
                        {Object.values(initialTables).map(table => (
                             <div
                                key={table.id}
                                onClick={() => table.status === 'available' && setSelectedTable(table.id)}
                                style={{ top: table.top, left: table.left }}
                                className={cn(
                                    "absolute flex h-20 w-20 cursor-pointer flex-col items-center justify-center border-2 border-dashed transition-colors",
                                    table.shape === 'square' ? 'rounded-md' : 'rounded-full',
                                    getStatusColor(table.status),
                                    selectedTable === table.id && "ring-2 ring-primary ring-offset-2"
                                )}
                             >
                                <span className="font-bold text-sm">Table {table.id}</span>
                                <span className="text-xs capitalize text-muted-foreground">{table.status}</span>
                             </div>
                        ))}
                    </div>
                </div>
                <div className="space-y-4">
                     <Label htmlFor="kitchen-notes" className="font-semibold">Kitchen Notes</Label>
                    <Textarea id="kitchen-notes" placeholder="Any special requests for the kitchen..." className="h-48 resize-none" />
                </div>
            </div>
            <div className="flex justify-end">
                <Button onClick={onOrderSubmitted} disabled={!selectedTable}>Submit Order to Kitchen</Button>
            </div>
        </DialogContent>
    )
}

export default function NewOrderPage() {
    const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
    const [isFinalizeDialogOpen, setIsFinalizeDialogOpen] = useState(false);

    const addToOrder = (recipe: typeof mockRecipes[0]) => {
        setOrderItems(prev => {
            const existingItem = prev.find(item => item.id === recipe.id);
            if (existingItem) {
                return prev.map(item => item.id === recipe.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { id: recipe.id, name: recipe.name, price: recipe.price, quantity: 1 }];
        });
    };

    const updateQuantity = (id: string, amount: number) => {
        setOrderItems(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(0, item.quantity + amount) } : item).filter(item => item.quantity > 0));
    };

    const handleOrderSubmitted = () => {
        // In a real app, this would submit to a backend.
        // For now, we'll just clear the order and close the dialog.
        setOrderItems([]);
        setIsFinalizeDialogOpen(false);
        // Optionally, show a success toast.
    }

    const total = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <Dialog open={isFinalizeDialogOpen} onOpenChange={setIsFinalizeDialogOpen}>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-theme(spacing.24))]">
        <div className="lg:col-span-2">
             <Tabs defaultValue="Main Course" className="h-full flex flex-col">
                <header>
                    <h1 className="font-headline text-4xl font-bold">New Order</h1>
                    <p className="text-muted-foreground">Select items to add to the order.</p>
                    <TabsList className="mt-4">
                        {categories.map(category => (
                            <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                        ))}
                    </TabsList>
                </header>
                
                <div className="py-4 flex-1 overflow-y-auto">
                    {categories.map(category => (
                        <TabsContent key={category} value={category}>
                             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                                {mockRecipes.filter(r => r.category === category).map(recipe => (
                                    <Card key={recipe.id} className="cursor-pointer hover:shadow-lg transition-shadow overflow-hidden group" onClick={() => addToOrder(recipe)}>
                                        <CardContent className="p-0 flex flex-col items-center">
                                            <div className="relative w-full aspect-square">
                                                <Image src={recipe.imageUrl} alt={recipe.name} fill className="object-cover rounded-t-lg transition-transform duration-300 group-hover:scale-105" data-ai-hint="food dish"/>
                                                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                                 <div className="absolute bottom-0 left-0 p-3 text-white">
                                                    <p className="font-semibold text-sm leading-tight">{recipe.name}</p>
                                                    <p className="text-xs">${recipe.price.toFixed(2)}</p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </TabsContent>
                    ))}
                </div>
            </Tabs>
        </div>
        <div className="h-full">
            <Card className="flex flex-col h-full">
                <CardHeader>
                    <CardTitle>Current Order</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between gap-4">
                    {orderItems.length === 0 ? (
                         <div className="flex-1 flex items-center justify-center">
                            <p className="text-muted-foreground">No items selected</p>
                        </div>
                    ) : (
                        <div className="space-y-4 overflow-y-auto">
                            {orderItems.map(item => (
                                <div key={item.id} className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium">{item.name}</p>
                                        <p className="text-muted-foreground text-sm">${item.price.toFixed(2)}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateQuantity(item.id, -1)}><Minus className="h-4 w-4" /></Button>
                                        <span className="w-6 text-center">{item.quantity}</span>
                                        <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => updateQuantity(item.id, 1)}><Plus className="h-4 w-4" /></Button>
                                        <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => setOrderItems(prev => prev.filter(i => i.id !== item.id))}><Trash2 className="h-4 w-4" /></Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                    <div className="mt-auto pt-4">
                        <Separator />
                        <div className="flex justify-between font-bold text-lg pt-4">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                         <DialogTrigger asChild>
                            <Button className="w-full mt-4" disabled={orderItems.length === 0}>Finalize Order</Button>
                         </DialogTrigger>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
    <FinalizeOrderDialog onOrderSubmitted={handleOrderSubmitted}/>
    </Dialog>
  );
}
