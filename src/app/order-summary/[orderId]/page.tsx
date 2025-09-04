
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { ChefHat } from 'lucide-react';
import { notFound } from 'next/navigation';

// Mock data - In a real app, this would be fetched from a database
const mockOrderDetails = {
    'ORD001': {
        id: 'ORD001',
        table: 5,
        timestamp: new Date('2023-10-23T19:30:00'),
        items: [
            { id: 'ITEM01', name: 'Spaghetti Carbonara', quantity: 1, price: 15.99 },
            { id: 'ITEM02', name: 'Bruschetta', quantity: 1, price: 8.50 },
            { id: 'ITEM03', name: 'Mojito', quantity: 2, price: 9.50 },
        ],
        subtotal: 43.49,
        tax: 3.48,
        total: 46.97,
    },
    'ORD003': {
        id: 'ORD003',
        table: 8,
        timestamp: new Date('2023-10-23T19:15:00'),
        items: [
            { id: 'ITEM04', name: 'Margherita Pizza', quantity: 2, price: 12.00 },
            { id: 'ITEM05', name: 'Caesar Salad', quantity: 1, price: 10.00 },
            { id: 'ITEM06', name: 'Tiramisu', quantity: 1, price: 7.00 },
            { id: 'ITEM07', name: 'Still Water', quantity: 3, price: 2.50 },
        ],
        subtotal: 48.50,
        tax: 3.88,
        total: 52.38,
    }
};

type OrderDetails = typeof mockOrderDetails['ORD001'];

// Helper function to simulate fetching data
const getOrderById = (id: string): OrderDetails | null => {
    return mockOrderDetails[id as keyof typeof mockOrderDetails] || null;
}

export default function OrderSummaryPage({ params }: { params: { orderId: string } }) {

    const order = getOrderById(params.orderId);

    if (!order) {
        notFound();
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4 sm:p-6">
            <div className="w-full max-w-2xl">
                <Card className="shadow-lg">
                    <CardHeader className="items-center text-center bg-card-foreground/5">
                        <div className="flex items-center gap-3 text-primary">
                            <ChefHat className="h-8 w-8" />
                            <h1 className="font-headline text-3xl font-bold text-foreground">
                                Visión Culinaria
                            </h1>
                        </div>
                        <CardTitle className="pt-2 text-2xl">Order Summary</CardTitle>
                        <CardDescription>Thank you for dining with us!</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6">
                        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                            <div>
                                <p className="font-semibold text-foreground">Order ID</p>
                                <p>{order.id}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-semibold text-foreground">Table</p>
                                <p>{order.table}</p>
                            </div>
                            <div className="col-span-2">
                                <p className="font-semibold text-foreground">Date & Time</p>
                                <p>{new Date(order.timestamp).toLocaleString()}</p>
                            </div>
                        </div>

                        <Separator className="my-6" />
                        
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[50%]">Item</TableHead>
                                    <TableHead className="text-center">Qty</TableHead>
                                    <TableHead className="text-right">Price</TableHead>
                                    <TableHead className="text-right">Total</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {order.items.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-medium">{item.name}</TableCell>
                                        <TableCell className="text-center">{item.quantity}</TableCell>
                                        <TableCell className="text-right">${item.price.toFixed(2)}</TableCell>
                                        <TableCell className="text-right">${(item.quantity * item.price).toFixed(2)}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        
                        <Separator className="my-6" />

                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span>${order.subtotal.toFixed(2)}</span>
                            </div>
                             <div className="flex justify-between">
                                <span className="text-muted-foreground">Tax (8%)</span>
                                <span>${order.tax.toFixed(2)}</span>
                            </div>
                             <div className="flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span>${order.total.toFixed(2)}</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                 <footer className="py-4 text-center text-xs text-muted-foreground">
                    &copy; {new Date().getFullYear()} Visión Culinaria. All rights reserved.
                </footer>
            </div>
        </div>
    );
}
