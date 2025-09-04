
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type Employee = {
  id: string;
  name: string;
  email: string;
  role: 'Waiter' | 'Manager' | 'Chef';
  status: 'Active' | 'Inactive';
};

const initialStaff: Employee[] = [
  { id: 'EMP001', name: 'Alice Johnson', email: 'alice@vision.com', role: 'Manager', status: 'Active' },
  { id: 'EMP002', name: 'Bob Williams', email: 'bob@vision.com', role: 'Waiter', status: 'Active' },
  { id: 'EMP003', name: 'Charlie Brown', email: 'charlie@vision.com', role: 'Chef', status: 'Active' },
  { id: 'EMP004', name: 'Diana Miller', email: 'diana@vision.com', role: 'Waiter', status: 'Inactive' },
];

function AddEmployeeForm({ onEmployeeAdded }: { onEmployeeAdded: (employee: Omit<Employee, 'id'>) => void }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState<'Waiter' | 'Manager' | 'Chef'>('Waiter');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onEmployeeAdded({ name, email, role, status: 'Active' });
    };
    
    return (
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" placeholder="e.g. John Doe" required />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="col-span-3" placeholder="e.g. john@example.com" required />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="role" className="text-right">Role</Label>
                 <Select onValueChange={(value: Employee['role']) => setRole(value)} defaultValue={role}>
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Waiter">Waiter</SelectItem>
                        <SelectItem value="Manager">Manager</SelectItem>
                        <SelectItem value="Chef">Chef</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex justify-end pt-4">
                <Button type="submit">Save Employee</Button>
            </div>
        </form>
    )
}

export default function StaffPage() {
    const [staff, setStaff] = useState<Employee[]>(initialStaff);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleEmployeeAdded = (newEmployee: Omit<Employee, 'id'>) => {
        setStaff(prev => [
            ...prev,
            {
                ...newEmployee,
                id: `EMP${String(prev.length + 1).padStart(3, '0')}`,
            }
        ]);
        setIsDialogOpen(false);
    }

  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between">
            <header>
                <h1 className="font-headline text-4xl font-bold">Staff Management</h1>
                <p className="text-muted-foreground">Handle staff profiles and assignments efficiently.</p>
            </header>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                    <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Employee
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                    <DialogTitle>Add New Employee</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to add a new staff member.
                    </DialogDescription>
                    </DialogHeader>
                    <AddEmployeeForm onEmployeeAdded={handleEmployeeAdded} />
                </DialogContent>
            </Dialog>
        </div>
      <Card>
        <CardHeader>
            <CardTitle>Employee Directory</CardTitle>
            <CardDescription>A list of all staff members in your restaurant.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                    <TableHead>
                    <span className="sr-only">Actions</span>
                    </TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {staff.map(employee => (
                    <TableRow key={employee.id}>
                    <TableCell className="font-medium">{employee.name}</TableCell>
                    <TableCell>{employee.email}</TableCell>
                    <TableCell>{employee.role}</TableCell>
                    <TableCell className="text-center">
                        <Badge variant={employee.status === 'Active' ? 'secondary' : 'outline'}>{employee.status}</Badge>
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
                            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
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
