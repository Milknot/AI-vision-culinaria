
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MoreHorizontal, Search, ListFilter, PlusCircle } from 'lucide-react';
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
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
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
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { DateRange } from "react-day-picker"
import { addDays, format } from "date-fns"
import { Separator } from '@/components/ui/separator';

type OrderItem = {
    id: string;
    name: string;
    quantity: number;
    price: number;
};

type Order = {
  id: string;
  table: number;
  source: 'In-House' | 'Uber Eats' | 'Online';
  total: number;
  status: 'New' | 'In Progress' | 'Completed' | 'Cancelled';
  timestamp: Date;
  items: OrderItem[];
};

const initialOrders: Order[] = [
  { id: 'ORD001', table: 5, source: 'In-House', total: 42.5, status: 'Completed', timestamp: new Date('2023-10-23T19:30:00'), items: [{id: 'ITEM001', name: 'Spaghetti Carbonara', quantity: 1, price: 15.99}, {id: 'ITEM002', name: 'Mojito', quantity: 2, price: 9.50}, {id: 'ITEM003', name: 'Bruschetta', quantity: 1, price: 8.51}]},
  { id: 'ORD002', table: 2, source: 'Uber Eats', total: 89.9, status: 'In Progress', timestamp: new Date('2023-10-23T19:25:00'), items: [{id: 'ITEM004', name: 'Margherita Pizza', quantity: 2, price: 12.00}, {id: 'ITEM005', name: 'Caesar Salad', quantity: 1, price: 10.00}] },
  { id: 'ORD003', table: 8, source: 'In-House', total: 120.0, status: 'Completed', timestamp: new Date('2023-10-23T19:15:00'), items: [{id: 'ITEM006', name: 'Tiramisu', quantity: 1, price: 7.00}] },
  { id: 'ORD004', table: 3, source: 'Online', total: 25.0, status: 'New', timestamp: new Date('2023-10-23T19:35:00'), items: [{id: 'ITEM007', name: 'Still Water', quantity: 3, price: 2.50}] },
  { id: 'ORD005', table: 11, source: 'In-House', total: 55.2, status: 'Cancelled', timestamp: new Date('2023-10-22T20:00:00'), items: [] },
  { id: 'ORD006', table: 1, source: 'Uber Eats', total: 33.75, status: 'In Progress', timestamp: new Date('2023-10-23T19:40:00'), items: [{id: 'ITEM001', name: 'Spaghetti Carbonara', quantity: 1, price: 15.99}] },
];

function PaymentProcessingDialog({ order }: { order: Order }) {
  const subtotal = order.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;
  
  return (
      <DialogContent className="max-w-2xl">
          <DialogHeader>
              <DialogTitle>Process Payment for Order {order.id}</DialogTitle>
              <DialogDescription>
                  Total Amount: ${order.total.toFixed(2)}
              </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              <div className="space-y-4">
                  <h3 className="font-semibold">Split Bill</h3>
                  <Button variant="outline" className="w-full justify-start">Split by Item</Button>
                  <div className="flex items-center gap-2">
                      <Input type="number" defaultValue="2" className="w-20" />
                      <Button variant="outline" className="flex-1">Split Evenly</Button>
                  </div>
                   <h3 className="font-semibold pt-4">Payment Options</h3>
                   <div className="flex gap-4">
                        <Button className="flex-1">Cash</Button>
                        <Button className="flex-1">Card</Button>
                   </div>
              </div>
              <div className="space-y-4">
                 <h3 className="font-semibold">Order Summary</h3>
                  <Card>
                      <CardContent className="p-4 space-y-4">
                          <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[60%]">Item</TableHead>
                                    <TableHead className="text-center">Qty</TableHead>
                                    <TableHead className="text-right">Total</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {order.items.map(item => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-medium">{item.name}</TableCell>
                                        <TableCell className="text-center">{item.quantity}</TableCell>
                                        <TableCell className="text-right">${(item.quantity * item.price).toFixed(2)}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                          </Table>
                          <Separator />
                           <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Tax (8%)</span>
                                    <span>${tax.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between font-bold text-base">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                           </div>
                      </CardContent>
                  </Card>
                   <Button variant="outline" className="w-full">Generate QR Code Summary</Button>
              </div>
          </div>
      </DialogContent>
  )
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(2023, 9, 20),
    to: addDays(new Date(2023, 9, 20), 5),
  })

  useEffect(() => {
    const interval = setInterval(() => {
        setOrders(prevOrders => {
            const updatableOrders = prevOrders.filter(o => o.status !== 'Completed' && o.status !== 'Cancelled');
            if (updatableOrders.length === 0) return prevOrders;

            // Decide whether to add a new order or update an existing one
            if (Math.random() > 0.6 && prevOrders.length < 10) {
                 // Add a new order
                 const newOrderId = `ORD${String(prevOrders.length + 10).padStart(3, '0')}`;
                 const newOrder: Order = {
                    id: newOrderId,
                    table: Math.floor(Math.random() * 15) + 1,
                    source: (['In-House', 'Uber Eats', 'Online'] as const)[Math.floor(Math.random() * 3)],
                    total: Math.random() * 100 + 20,
                    status: 'New',
                    timestamp: new Date(),
                    items: [{id: 'ITEM001', name: 'New Item', quantity: 1, price: 10.00}]
                 };
                 return [newOrder, ...prevOrders];
            } else {
                 // Update an existing order
                const orderToUpdate = updatableOrders[Math.floor(Math.random() * updatableOrders.length)];
                let newStatus: Order['status'] = orderToUpdate.status;
                
                if (orderToUpdate.status === 'New') {
                    newStatus = 'In Progress';
                } else if (orderToUpdate.status === 'In Progress') {
                    newStatus = 'Completed';
                }
                
                return prevOrders.map(o => o.id === orderToUpdate.id ? { ...o, status: newStatus } : o);
            }
        })
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusBadgeVariant = (status: Order['status']) => {
    switch (status) {
      case 'Completed': return 'secondary';
      case 'In Progress': return 'default';
      case 'New': return 'outline';
      case 'Cancelled': return 'destructive';
      default: return 'default';
    }
  }

  const getStatusBadgeClass = (status: Order['status']) => {
    switch (status) {
        case 'In Progress': return 'bg-accent text-accent-foreground hover:bg-accent/80';
        case 'New': return 'bg-primary/20 text-primary-foreground hover:bg-primary/30';
        default: return '';
    }
  }


  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <header>
          <h1 className="font-headline text-4xl font-bold">Orders Dashboard</h1>
          <p className="text-muted-foreground">A real-time overview of all restaurant orders.</p>
        </header>
         <Button asChild>
              <Link href="/orders/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                New Order
              </Link>
          </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Orders</CardTitle>
          <CardDescription>
            Filter, search, and manage all orders from every source.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center gap-4 pb-4">
            <div className="relative flex-1 md:grow-0">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Search orders..."
                    className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                />
            </div>
            <div className="flex flex-wrap gap-2 ml-auto">
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                        id="date"
                        variant={"outline"}
                        className="w-[260px] justify-start text-left font-normal"
                        >
                        <ListFilter className="mr-2 h-4 w-4" />
                        {date?.from ? (
                            date.to ? (
                            <>
                                {format(date.from, "LLL dd, y")} -{" "}
                                {format(date.to, "LLL dd, y")}
                            </>
                            ) : (
                            format(date.from, "LLL dd, y")
                            )
                        ) : (
                            <span>Pick a date</span>
                        )}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="end">
                        <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={date?.from}
                        selected={date}
                        onSelect={setDate}
                        numberOfMonths={2}
                        />
                    </PopoverContent>
                </Popover>
                
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline">
                        <ListFilter className="mr-2 h-4 w-4" />
                        Filters
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[200px]">
                        <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuCheckboxItem checked>New</DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem checked>In Progress</DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem>Completed</DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem>Cancelled</DropdownMenuCheckboxItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel>Filter by Source</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuCheckboxItem checked>In-House</DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem checked>Uber Eats</DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem checked>Online</DropdownMenuCheckboxItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead className="text-center">Table</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map(order => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell className="text-center">{order.table}</TableCell>
                  <TableCell>{order.source}</TableCell>
                  <TableCell>{format(order.timestamp, 'PPpp')}</TableCell>
                  <TableCell className="text-right">${order.total.toFixed(2)}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={getStatusBadgeVariant(order.status)} className={getStatusBadgeClass(order.status)}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                   <Dialog>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Change Status</DropdownMenuItem>
                        {order.status === 'Completed' && (
                            <DialogTrigger asChild>
                                <DropdownMenuItem>Process Payment</DropdownMenuItem>
                            </DialogTrigger>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">Cancel Order</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    {order.status === 'Completed' && <PaymentProcessingDialog order={order} />}
                   </Dialog>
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
