
"use client";

import { useState, useCallback } from 'react';
import { DndProvider, useDrag, useDrop, XYCoord } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Hand, Square, Circle } from 'lucide-react';

const ItemTypes = {
  TABLE: 'table',
};

interface TableProps {
  id: number;
  left: number;
  top: number;
  shape: 'square' | 'circle';
}

interface DraggableTableProps {
    id: any;
    left: number;
    top: number;
    shape: 'square' | 'circle';
    children?: React.ReactNode;
}

const DraggableTable: React.FC<DraggableTableProps> = ({ id, left, top, shape, children }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.TABLE,
    item: { id, left, top, shape },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }), [id, left, top, shape]);

  return (
    <div
      ref={drag}
      className="absolute cursor-move p-2"
      style={{ left, top, opacity: isDragging ? 0.5 : 1 }}
    >
      {shape === 'square' ? (
        <div className="h-20 w-20 rounded-md border-2 border-primary bg-card flex items-center justify-center">
            {children}
        </div>
      ) : (
        <div className="h-20 w-20 rounded-full border-2 border-primary bg-card flex items-center justify-center">
            {children}
        </div>
      )}
    </div>
  );
};


const TableToolboxItem = ({ shape }: { shape: 'square' | 'circle' }) => {
    const [{ isDragging }, drag] = useDrag(() => ({
        type: ItemTypes.TABLE,
        item: { shape }, // When dragging from toolbox, we only care about the shape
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

function FloorPlan() {
  const [tables, setTables] = useState<Record<string, TableProps>>({
    '1': { id: 1, top: 20, left: 80, shape: 'square' },
    '2': { id: 2, top: 120, left: 20, shape: 'circle' },
  });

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
      
      // This handles moving an existing table
      if (item.id !== undefined && item.left !== undefined && item.top !== undefined) {
        const left = Math.round(item.left + delta!.x);
        const top = Math.round(item.top + delta!.y);
        moveTable(item.id, left, top);
      } else { 
        // This handles dropping a new table from the toolbox
        const dropTargetOffset = monitor.getClientOffset() as XYCoord;
        const canvas = document.getElementById('floorplan-canvas');
        const canvasRect = canvas?.getBoundingClientRect();

        if (dropTargetOffset && canvasRect) {
            const newId = Object.keys(tables).length + 1;
            const newTable: TableProps = {
                id: newId,
                shape: item.shape, // Use shape from the toolbox item
                left: dropTargetOffset.x - canvasRect.left - 40, // Adjust for centering
                top: dropTargetOffset.y - canvasRect.top - 40, // Adjust for centering
            };
            setTables(prev => ({...prev, [newId]: newTable}));
        }
      }
      return undefined;
    },
  }), [moveTable, tables]);

  return (
        <div className="lg:col-span-3">
            <Card className="h-full min-h-[60vh]">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Floor Plan</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Hand className="h-4 w-4" />
                    <span>Drag tables to arrange them</span>
                </div>
              </CardHeader>
              <CardContent ref={drop} id="floorplan-canvas" className="relative h-full w-full rounded-lg border-2 border-dashed">
                {Object.values(tables).map((table) => (
                  <DraggableTable key={table.id} id={table.id} left={table.left} top={table.top} shape={table.shape}>
                    <span className="font-bold text-lg">{table.id}</span>
                  </DraggableTable>
                ))}
              </CardContent>
            </Card>
          </div>
    )
}

export default function TablesPage() {
  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex flex-col gap-6 h-full">
        <header>
          <h1 className="font-headline text-4xl font-bold">Table Management</h1>
          <p className="text-muted-foreground">
            Drag and drop to create your restaurant's floor plan.
          </p>
        </header>

        <div className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Toolbox</CardTitle>
              </CardHeader>
              <CardContent className="flex justify-around gap-4">
                <TableToolboxItem shape="square" />
                <TableToolboxItem shape="circle" />
              </CardContent>
            </Card>
          </div>
          <FloorPlan />
        </div>
      </div>
    </DndProvider>
  );
}
