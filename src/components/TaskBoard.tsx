
import React, { useState, useEffect } from 'react';
import { useToast } from "@/hooks/use-toast";
import TaskColumn, { Column } from './TaskColumn';
import { Task } from './TaskCard';

// Initial data for the maintenance board
const initialColumns: Column[] = [
  {
    id: 'received',
    title: 'Received',
    color: 'muted',
    tasks: [
      {
        id: 'm1',
        title: 'Leaky faucet - Apt 3B',
        description: 'Kitchen sink faucet dripping constantly',
        tag: { color: 'blue', label: 'Plumbing' },
        dueDate: 'Today',
        assignees: 1,
        progress: { completed: 0, total: 3 }
      },
      {
        id: 'm2',
        title: 'HVAC not cooling - Apt 7A',
        description: 'Air conditioning unit not working properly',
        tag: { color: 'red', label: 'HVAC' },
        dueDate: 'Today',
        assignees: 1,
        progress: { completed: 0, total: 4 }
      },
      {
        id: 'm3',
        title: 'Light fixture replacement',
        description: 'Hallway light fixture needs replacement',
        tag: { color: 'yellow', label: 'Electrical' },
        dueDate: 'Tomorrow',
        assignees: 1,
        progress: { completed: 0, total: 2 }
      },
    ]
  },
  {
    id: 'assigned',
    title: 'Assigned',
    color: 'blue',
    tasks: [
      {
        id: 'm4',
        title: 'Dishwasher repair - Apt 5C',
        description: 'Unit not draining properly, needs service',
        tag: { color: 'green', label: 'Appliance' },
        dueDate: 'Today',
        assignees: 1,
        progress: { completed: 1, total: 3 }
      },
      {
        id: 'm5',
        title: 'Carpet cleaning - Unit 12B',
        description: 'Pre-move-in deep cleaning scheduled',
        tag: { color: 'purple', label: 'Cleaning' },
        dueDate: 'Tomorrow',
        assignees: 1,
        progress: { completed: 1, total: 2 }
      },
      {
        id: 'm6',
        title: 'Smoke detector battery',
        description: 'Replace batteries in all units on floor 3',
        tag: { color: 'red', label: 'Safety' },
        dueDate: 'This Week',
        assignees: 1,
        progress: { completed: 2, total: 8 }
      }
    ]
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    color: 'amber',
    tasks: [
      {
        id: 'm7',
        title: 'Boiler maintenance - Building A',
        description: 'Annual boiler inspection and tune-up',
        tag: { color: 'red', label: 'HVAC' },
        dueDate: 'Today',
        assignees: 1,
        progress: { completed: 2, total: 4 }
      },
      {
        id: 'm8',
        title: 'Window repair - Apt 8D',
        description: 'Broken window latch needs replacement',
        tag: { color: 'blue', label: 'Maintenance' },
        dueDate: 'Yesterday',
        assignees: 1,
        progress: { completed: 1, total: 2 }
      }
    ]
  },
  {
    id: 'completed',
    title: 'Completed',
    color: 'green',
    tasks: [
      {
        id: 'm9',
        title: 'Bathroom faucet - Apt 4A',
        description: 'Replaced leaky bathroom faucet',
        tag: { color: 'blue', label: 'Plumbing' },
        dueDate: 'Yesterday',
        assignees: 1,
        progress: { completed: 3, total: 3 }
      },
      {
        id: 'm10',
        title: 'Pest control - Floor 2',
        description: 'Monthly pest control treatment completed',
        tag: { color: 'yellow', label: 'Pest Control' },
        dueDate: 'May 9',
        assignees: 1,
        progress: { completed: 4, total: 4 }
      },
      {
        id: 'm11',
        title: 'Lock replacement - Unit 6B',
        description: 'Replaced broken deadbolt lock',
        tag: { color: 'red', label: 'Security' },
        dueDate: 'May 8',
        assignees: 1,
        progress: { completed: 2, total: 2 }
      }
    ]
  }
];

interface TaskBoardProps {
  className?: string;
}

const TaskBoard: React.FC<TaskBoardProps> = ({ className }) => {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);
  const [dragSourceColumn, setDragSourceColumn] = useState<string | null>(null);
  const { toast } = useToast();

  const handleTaskDragStart = (e: React.DragEvent, task: Task) => {
    e.dataTransfer.setData('taskId', task.id);
    setDraggedTask(task);
    
    // Find source column
    const sourceColumn = columns.find(col => 
      col.tasks.some(t => t.id === task.id)
    );
    
    if (sourceColumn) {
      setDragSourceColumn(sourceColumn.id);
      e.dataTransfer.setData('sourceColumnId', sourceColumn.id);
    }
  };

  const handleTaskDragEnd = () => {
    setDraggedTask(null);
    setDragSourceColumn(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDragLeave = (e: React.DragEvent) => {
    // Handle drag leave logic if needed
  };

  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();
    
    const taskId = e.dataTransfer.getData('taskId');
    const sourceColumnId = e.dataTransfer.getData('sourceColumnId');
    
    if (!taskId || !sourceColumnId || sourceColumnId === targetColumnId) {
      return;
    }
    
    // Update columns state
    const newColumns = columns.map(column => {
      // Remove task from source column
      if (column.id === sourceColumnId) {
        return {
          ...column,
          tasks: column.tasks.filter(task => task.id !== taskId)
        };
      }
      
      // Add task to target column
      if (column.id === targetColumnId) {
        const taskToMove = columns.find(col => col.id === sourceColumnId)?.tasks.find(task => task.id === taskId);
        if (taskToMove) {
          return {
            ...column,
            tasks: [...column.tasks, taskToMove]
          };
        }
      }
      
      return column;
    });
    
    setColumns(newColumns);
    
    // Show a toast notification
    const targetColumn = columns.find(col => col.id === targetColumnId);
    if (targetColumn && draggedTask) {
      toast({
        title: "Task moved",
        description: `${draggedTask.title} moved to ${targetColumn.title}`,
      });
    }
  };

  const handleStatusChange = (taskId: string, newStatus: string) => {
    // This function can be used for programmatic status changes (not used in this implementation)
  };

  return (
    <div className={`flex gap-4 overflow-x-auto pb-4 ${className}`}>
      {columns.map(column => (
        <TaskColumn
          key={column.id}
          column={column}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onTaskDragStart={handleTaskDragStart}
          onTaskDragEnd={handleTaskDragEnd}
          onStatusChange={handleStatusChange}
        />
      ))}
    </div>
  );
};

export default TaskBoard;
