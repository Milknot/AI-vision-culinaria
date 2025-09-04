
"use client";

import { useState, useCallback } from 'react';
import { DndProvider, useDrag, useDrop, XYCoord } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Hand, Square, Circle, User, Save } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from "@/hooks/use-toast"

const ItemTypes = {
  TABLE: 'table',
  WAITER: 'waiter'
};

type TableStatus = 'available' | 'occupied' | 'reserved' | 'needs attention';

interface TableProps {
  id: number;
  left: number;
  top: number;
  shape: 'square' | 'circle';
  status: TableStatus;
  waiterId?: string;
}

interface Waiter {
    id: string;
    name: string;
}

const initialWaiters: Waiter[] = [
    { id: 'W001', name: 'Bob Williams' },
    { id: 'W002', name: 'Diana Miller' },
    { id: 'W003', name: 'John Doe' },
];

interface DraggableTableProps {
    id: any;
    left: number;
    top: number;
    shape: 'square' | 'circle';
    status: TableStatus;
    waiter?: Waiter;
    onAssignWaiter: (tableId: number, waiterId: string) => void;
    children?: React.ReactNode;
}

const DraggableTable: React.FC<DraggableTableProps> = ({ id, left, top, shape, status, waiter, onAssignWaiter, children }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.TABLE,
    item: { id, left, top, shape },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }), [id, left, top, shape]);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: ItemTypes.WAITER,
    drop: (item: { id: string }) => onAssignWaiter(id, item.id),
    collect: (monitor) => ({
        isOver: !!monitor.isOver(),
    }),
  }), [id, onAssignWaiter]);

  const getStatusColor = (status: TableStatus) => {
    switch(status) {
        case 'available': return 'border-green-500 bg-green-500/10';
        case 'occupied': return 'border-yellow-500 bg-yellow-500/10';
        case 'reserved': return 'border-blue-500 bg-blue-500/10';
        case 'needs attention': return 'border-red-500 bg-red-500/10 animate-pulse';
        default: return 'border-primary bg-card';
    }
  }

  return (
    <div
      ref={(node) => drag(drop(node))}
      className={cn(
          "absolute cursor-move p-2 flex flex-col items-center justify-center transition-colors",
          getStatusColor(status),
          isOver && "bg-accent"
      )}
      style={{ left, top, opacity: isDragging ? 0.5 : 1 }}
    >
      {shape === 'square' ? (
        <div className="h-24 w-24 rounded-md border-2 border-dashed">
            <div className="flex flex-col items-center justify-center h-full w-full">
                {children}
                {waiter && <Badge variant="secondary" className="mt-1">{waiter.name}</Badge>}
            </div>
        </div>
      ) : (
        <div className="h-24 w-24 rounded-full border-2 border-dashed">
             <div className="flex flex-col items-center justify-center h-full w-full">
                {children}
                {waiter && <Badge variant="secondary" className="mt-1">{waiter.name}</Badge>}
            </div>
        </div>
      )}
    </div>
  );
};


const TableToolboxItem = ({ shape }: { shape: 'square' | 'circle' }) => {
    const [{ isDragging }, drag] = useDrag(() => ({
        type: ItemTypes.TABLE,
        item: { shape },
        collect: (monitor) => ({
            isDragging: monitor.isDragging(),
        }),
    }));

    return (
        <Button ref={drag} variant="outline" size="lg" className="flex h-24 w-24 cursor-grab flex-col items-center justify-center gap-2">
            {shape === 'square' ? <Square className="h-8 w-8" /> : <Circle className="h-8 w-8" />}
            <span>{shape === 'square' ? 'Square' : 'Round'}</span>
        </Button>
    )
}

const WaiterItem = ({ waiter }: { waiter: Waiter }) => {
    const [{ isDragging }, drag] = useDrag(() => ({
        type: ItemTypes.WAITER,
        item: { id: waiter.id },
        collect: (monitor) => ({
            isDragging: monitor.isDragging(),
        }),
    }));
    return (
        <div 
            ref={drag}
            className={cn(
                "flex items-center gap-3 rounded-lg border p-3 cursor-grab",
                 isDragging ? "opacity-50" : "opacity-100"
            )}
        >
            <User className="h-5 w-5 text-muted-foreground" />
            <span className="font-medium">{waiter.name}</span>
        </div>
    )
}


function FloorPlan() {
  const [tables, setTables] = useState<Record<string, TableProps>>({
    '1': { id: 1, top: 20, left: 80, shape: 'square', status: 'available' },
    '2': { id: 2, top: 180, left: 20, shape: 'circle', status: 'occupied' },
    '3': { id: 3, top: 20, left: 280, shape: 'circle', status: 'reserved' },
    '4': { id: 4, top: 180, left: 220, shape: 'square', status: 'needs attention' },
  });
  const [waiters, setWaiters] = useState<Waiter[]>(initialWaiters);
  const { toast } = useToast()

  const handleAssignWaiter = useCallback((tableId: number, waiterId: string) => {
    setTables(prev => ({
        ...prev,
        [tableId]: { ...prev[tableId], waiterId }
    }))
  }, []);

  const moveTable = useCallback((id: number, left: number, top: number) => {
    setTables((prevTables) => ({
      ...prevTables,
      [id]: { ...prevTables[id], left, top },
    }));
  }, []);

  const [, drop] = useDrop(() => ({
    accept: ItemTypes.TABLE,
    drop(item: { id?: number, shape: 'square' | 'circle', left?: number, top?: number }, monitor) {
      const delta = monitor.getDifferenceFromInitialOffset();
      
      if (item.id !== undefined && item.left !== undefined && item.top !== undefined) {
        const left = Math.round(item.left + delta!.x);
        const top = Math.round(item.top + delta!.y);
        moveTable(item.id, left, top);
      } else { 
        const dropTargetOffset = monitor.getClientOffset() as XYCoord;
        const canvas = document.getElementById('floorplan-canvas');
        const canvasRect = canvas?.getBoundingClientRect();

        if (dropTargetOffset && canvasRect) {
            const newId = Object.keys(tables).length + 1;
            const newTable: TableProps = {
                id: newId,
                shape: item.shape,
                left: dropTargetOffset.x - canvasRect.left - 60,
                top: dropTargetOffset.y - canvasRect.top - 60,
                status: 'available',
            };
            setTables(prev => ({...prev, [newId]: newTable}));
        }
      }
      return undefined;
    },
  }), [moveTable, tables]);
  
  const handleSaveLayout = () => {
    // In a real app, this would write to Firestore.
    // For now, we'll log it to the console and show a toast.
    console.log("Saving layout:", tables);
    toast({
        title: "Layout Saved!",
        description: "The current table layout has been saved.",
    });
  }

  return (
    <div className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-4">
        <div className="lg:col-span-1 flex flex-col gap-6">
        <Card>
            <CardHeader>
            <CardTitle>Toolbox</CardTitle>
            <CardDescription>Add tables to the floor plan by dragging and dropping them.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-around gap-4">
            <TableToolboxItem shape="square" />
            <TableToolboxItem shape="circle" />
            </CardContent>
        </Card>
            <Card>
            <CardHeader>
            <CardTitle>Waiters</CardTitle>
            <CardDescription>Drag a waiter and drop them onto a table to assign them.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
            {waiters.map(waiter => <WaiterItem key={waiter.id} waiter={waiter} />)}
            </CardContent>
        </Card>
        </div>

        <div className="lg:col-span-3">
            <Card className="h-full min-h-[70vh]">
            <CardHeader className="flex flex-row items-start justify-between">
                <div className="space-y-1.5">
                    <CardTitle>Floor Plan & Assignments</CardTitle>
                    <CardDescription>Drag waiters to tables to assign them. Drag tables to move.</CardDescription>
                </div>
                <Button onClick={handleSaveLayout}>
                    <Save className="mr-2 h-4 w-4" />
                    Save Layout
                </Button>
            </CardHeader>
            <CardContent ref={drop} id="floorplan-canvas" className="relative h-full w-full rounded-lg border-2 border-dashed">
                {Object.values(tables).map((table) => (
                <DraggableTable 
                    key={table.id}
                    {...table}
                    onAssignWaiter={handleAssignWaiter}
                    waiter={waiters.find(w => w.id === table.waiterId)}
                >
                    <span className="font-bold text-lg">Table {table.id}</span>
                    <span className="text-xs capitalize text-muted-foreground">{table.status}</span>
                </DraggableTable>
                ))}
            </CardContent>
            </Card>
        </div>
    </div>
  );
}

export default function TablesPage() {
  return (
      <DndProvider backend={HTML5Backend}>
        <div className="flex flex-col gap-6 h-full">
            <header>
            <h1 className="font-headline text-4xl font-bold">Table Management</h1>
            <p className="text-muted-foreground">
                Manage your restaurant's floor plan and assign staff to tables.
            </p>
            </header>

            <FloorPlan />
            
            <Separator className="my-4"/>

            <div className="space-y-2">
                <h3 className="font-headline text-2xl font-bold">Status Legend</h3>
                <div className="flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-4 rounded-sm border-2 border-green-500 bg-green-500/10" />
                        <span>Available</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-4 rounded-sm border-2 border-yellow-500 bg-yellow-500/10" />
                        <span>Occupied</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-4 rounded-sm border-2 border-blue-500 bg-blue-500/10" />
                        <span>Reserved</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-4 rounded-sm border-2 border-red-500 bg-red-500/10" />
                        <span>Needs Attention</span>
                    </div>
                </div>
            </div>
        </div>
      </DndProvider>
  );
}
