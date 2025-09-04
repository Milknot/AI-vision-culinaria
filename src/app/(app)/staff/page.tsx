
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';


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

function EmployeeForm({ onEmployeeSaved, employeeToEdit, onDone }: { onEmployeeSaved: (employee: Omit<Employee, 'id'>) => void, employeeToEdit?: Employee | null, onDone: () => void }) {
    const [name, setName] = useState(employeeToEdit?.name || '');
    const [email, setEmail] = useState(employeeToEdit?.email || '');
    const [role, setRole] = useState<'Waiter' | 'Manager' | 'Chef'>(employeeToEdit?.role || 'Waiter');
    const [status, setStatus] = useState<'Active' | 'Inactive'>(employeeToEdit?.status || 'Active');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onEmployeeSaved({ name, email, role, status });
        onDone();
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
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="status" className="text-right">Status</Label>
                 <Select onValueChange={(value: Employee['status']) => setStatus(value)} defaultValue={status}>
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select a status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex justify-end pt-4 gap-2">
                <Button type="button" variant="outline" onClick={onDone}>Cancel</Button>
                <Button type="submit">Save Employee</Button>
            </div>
        </form>
    )
}

export default function StaffPage() {
    const [staff, setStaff] = useState<Employee[]>(initialStaff);
    const [dialogMode, setDialogMode] = useState<'add' | 'edit' | null>(null);
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

    const handleSaveEmployee = (employeeData: Omit<Employee, 'id'>) => {
        if (dialogMode === 'edit' && selectedEmployee) {
            setStaff(prev => prev.map(emp => emp.id === selectedEmployee.id ? { ...emp, ...employeeData } : emp));
        } else {
            setStaff(prev => [
                ...prev,
                {
                    ...employeeData,
                    id: `EMP${String(prev.length + 1).padStart(3, '0')}`,
                }
            ]);
        }
        setDialogMode(null);
        setSelectedEmployee(null);
    }
    
    const handleAddClick = () => {
        setSelectedEmployee(null);
        setDialogMode('add');
    }

    const handleEditClick = (employee: Employee) => {
        setSelectedEmployee(employee);
        setDialogMode('edit');
    }

    const handleDelete = (employeeId: string) => {
        // In a real app, this would be an API call.
        setStaff(prev => prev.filter(emp => emp.id !== employeeId));
    }


  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between">
            <header>
                <h1 className="font-headline text-4xl font-bold">Staff Management</h1>
                <p className="text-muted-foreground">Handle staff profiles and assignments efficiently.</p>
            </header>
            <Button onClick={handleAddClick}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Employee
            </Button>
        </div>
        <Dialog open={dialogMode !== null} onOpenChange={(isOpen) => !isOpen && setDialogMode(null)}>
             <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{dialogMode === 'edit' ? 'Edit Employee' : 'Add New Employee'}</DialogTitle>
                    <DialogDescription>
                        {dialogMode === 'edit' ? 'Update the details for this staff member.' : 'Fill in the details below to add a new staff member.'}
                    </DialogDescription>
                </DialogHeader>
                {dialogMode && (
                    <EmployeeForm 
                        key={selectedEmployee?.id || 'add'}
                        onEmployeeSaved={handleSaveEmployee} 
                        employeeToEdit={selectedEmployee} 
                        onDone={() => setDialogMode(null)}
                    />
                )}
            </DialogContent>
        </Dialog>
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
                                <DropdownMenuItem onClick={() => handleEditClick(employee)}>Edit</DropdownMenuItem>
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                </AlertDialogTrigger>
                            </DropdownMenuContent>
                            </DropdownMenu>
                             <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the employee record for {employee.name}.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDelete(employee.id)}>Delete</AlertDialogAction>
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
