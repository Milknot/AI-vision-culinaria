
"use client";

import { useState, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, FileStack, AlertTriangle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type InventoryItem = {
    id: string;
    name: string;
    stock: number;
    capacity: number;
    minThreshold: number;
    unitCost: number;
    // For variance calculation
    stockAtLastRestock: number;
    estimatedConsumption: number;
};

const initialInventory: InventoryItem[] = [
    { id: "ITEM001", name: "Spaghetti Pasta", stock: 50, capacity: 100, minThreshold: 20, unitCost: 1.50, stockAtLastRestock: 80, estimatedConsumption: 28 },
    { id: "ITEM002", name: "Pancetta", stock: 15, capacity: 50, minThreshold: 10, unitCost: 8.75, stockAtLastRestock: 40, estimatedConsumption: 22 },
    { id: "ITEM003", name: "Eggs (dozen)", stock: 8, capacity: 24, minThreshold: 5, unitCost: 2.20, stockAtLastRestock: 20, estimatedConsumption: 10 },
    { id: "ITEM004", name: "Parmesan Cheese (kg)", stock: 25, capacity: 40, minThreshold: 10, unitCost: 15.00, stockAtLastRestock: 35, estimatedConsumption: 8 },
    { id: "ITEM005", name: "Tomatoes (kg)", stock: 40, capacity: 100, minThreshold: 30, unitCost: 3.00, stockAtLastRestock: 90, estimatedConsumption: 55 },
    { id: "ITEM006", name: "Pizza Dough Ball", stock: 18, capacity: 150, minThreshold: 50, unitCost: 0.80, stockAtLastRestock: 100, estimatedConsumption: 80 },
];

function AdjustmentDialogContent({ onOpenChange }: { onOpenChange: (open: boolean) => void }) {
    const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
    const [physicalCount, setPhysicalCount] = useState<number | ''>('');
    const [quantityReceived, setQuantityReceived] = useState<number | ''>('');
    const [newUnitPrice, setNewUnitPrice] = useState<number | ''>('');
    const [showVariance, setShowVariance] = useState(false);

    const selectedProduct = useMemo(() => {
        return initialInventory.find(p => p.id === selectedProductId) || null;
    }, [selectedProductId]);

    const handleProductSelect = (productId: string) => {
        setSelectedProductId(productId);
        setShowVariance(false);
        setPhysicalCount('');
        setQuantityReceived('');
        setNewUnitPrice('');
    }

    const varianceData = useMemo(() => {
        if (!selectedProduct || physicalCount === '') return null;
        const actualConsumption = selectedProduct.stockAtLastRestock - physicalCount;
        const variance = selectedProduct.estimatedConsumption - actualConsumption;
        return {
            actualConsumption,
            variance,
            estimatedConsumption: selectedProduct.estimatedConsumption
        };
    }, [selectedProduct, physicalCount]);
    
    const calculationPreview = useMemo(() => {
        if (!selectedProduct || quantityReceived === '' || newUnitPrice === '') return null;
        const currentStockValue = selectedProduct.stock * selectedProduct.unitCost;
        const newStockValue = quantityReceived * newUnitPrice;
        const totalStock = selectedProduct.stock + quantityReceived;
        const newWeightedAverageCost = (currentStockValue + newStockValue) / totalStock;
        
        return {
            newStockLevel: totalStock,
            newWeightedAverageCost: newWeightedAverageCost.toFixed(2),
        };
    }, [selectedProduct, quantityReceived, newUnitPrice]);

    return (
        <DialogContent className="max-w-2xl">
            <DialogHeader>
                <DialogTitle>Receive Stock / Perform Adjustment</DialogTitle>
                <DialogDescription>
                Update stock levels, perform physical counts, and analyze consumption variance.
                </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
                <div className="space-y-2">
                    <Label htmlFor="product-select">Select Product</Label>
                     <Select onValueChange={handleProductSelect} value={selectedProductId || ''}>
                        <SelectTrigger id="product-select">
                            <SelectValue placeholder="Choose a product to adjust..." />
                        </SelectTrigger>
                        <SelectContent>
                            {initialInventory.map(item => (
                                <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                
                {selectedProduct && (
                    <>
                        <Separator />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="physical-count">Actual Stock Before Restock</Label>
                                <Input id="physical-count" type="number" placeholder="Enter physical count" value={physicalCount} onChange={e => setPhysicalCount(e.target.value === '' ? '' : Number(e.target.value))} />
                            </div>
                            <div className="space-y-2 flex items-end">
                                <Button onClick={() => setShowVariance(true)} className="w-full" disabled={physicalCount === ''}>Analyze Consumption Variance</Button>
                            </div>
                        </div>

                        {showVariance && varianceData && (
                            <Alert variant={varianceData.variance !== 0 ? "destructive" : "default"}>
                                <AlertTriangle className="h-4 w-4" />
                                <AlertTitle>Consumption Variance Analysis</AlertTitle>
                                <AlertDescription>
                                    <p>Expected Consumption: <strong>{varianceData.estimatedConsumption} units</strong></p>
                                    <p>Actual Consumption: <strong>{varianceData.actualConsumption} units</strong></p>
                                    <p>Variance: <strong className={varianceData.variance !== 0 ? "text-destructive-foreground" : ""}>{Math.abs(varianceData.variance)} units ({varianceData.variance > 0 ? 'under-consumed' : varianceData.variance < 0 ? 'over-consumed' : 'no variance'})</strong></p>
                                </AlertDescription>
                            </Alert>
                        )}
                        
                        <Separator />
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="quantity-received">Quantity Received</Label>
                                <Input id="quantity-received" type="number" placeholder="e.g., 50" value={quantityReceived} onChange={e => setQuantityReceived(e.target.value === '' ? '' : Number(e.target.value))} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="unit-price">Unitary Price of New Stock</Label>
                                <Input id="unit-price" type="number" placeholder="e.g., 1.55" value={newUnitPrice} onChange={e => setNewUnitPrice(e.target.value === '' ? '' : Number(e.target.value))} />
                            </div>
                        </div>
                        {calculationPreview && (
                             <Card className="bg-muted/50">
                                <CardHeader>
                                    <CardTitle className="text-base">Calculation Preview</CardTitle>
                                </CardHeader>
                                <CardContent className="text-sm space-y-1">
                                    <p>New Weighted Average Cost: <strong className="font-mono">${calculationPreview.newWeightedAverageCost}</strong></p>
                                    <p>New Stock Level: <strong className="font-mono">{calculationPreview.newStockLevel} units</strong></p>
                                </CardContent>
                            </Card>
                        )}
                    </>
                )}
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button disabled={!selectedProduct || !calculationPreview}>Save Adjustment</Button>
            </DialogFooter>
        </DialogContent>
    )
}

export default function InventoryPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const getStockProgressVariant = (stock: number, capacity: number, minThreshold: number) => {
    const percentage = (stock / capacity) * 100;
    const thresholdPercentage = (minThreshold / capacity) * 100;

    if (percentage < thresholdPercentage) return "destructive";
    if (percentage < thresholdPercentage * 1.5) return "accent";
    return "primary";
  }

  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between">
            <header>
                <h1 className="font-headline text-4xl font-bold">Inventory Control</h1>
                <p className="text-muted-foreground">Automated inventory tracking and variance analysis.</p>
            </header>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Receive Stock / Adjust
                </Button>
              </DialogTrigger>
              <AdjustmentDialogContent onOpenChange={setIsDialogOpen} />
            </Dialog>
        </div>
      
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
             <FileStack className="h-6 w-6" />
             <CardTitle>Inventory Dashboard</CardTitle>
          </div>
          <CardDescription>
            A central view of all products, displaying current stock levels and costs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Name</TableHead>
                <TableHead className="w-[30%]">Current Stock Level</TableHead>
                <TableHead className="text-center">Min. Threshold</TableHead>
                <TableHead className="text-right">Weighted Avg. Unit Cost</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
                {initialInventory.map(item => (
                    <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell>
                            <div className="flex items-center gap-4">
                                <Progress 
                                  value={(item.stock / item.capacity) * 100} 
                                  className="h-3"
                                  indicatorClassName={
                                      getStockProgressVariant(item.stock, item.capacity, item.minThreshold) === "destructive" ? "bg-destructive" :
                                      getStockProgressVariant(item.stock, item.capacity, item.minThreshold) === "accent" ? "bg-accent" : "bg-primary"
                                  }
                                />
                                <span className="text-sm text-muted-foreground whitespace-nowrap">{item.stock} / {item.capacity}</span>
                            </div>
                        </TableCell>
                         <TableCell className="text-center">{item.minThreshold}</TableCell>
                        <TableCell className="text-right">${item.unitCost.toFixed(2)}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
