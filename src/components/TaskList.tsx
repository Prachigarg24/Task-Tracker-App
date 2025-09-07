import { useState } from "react";
import { Task, TaskFilters, TaskStats } from "../types/task";
import { TaskCard } from "./TaskCard";
import { TaskForm } from "./TaskForm";
import { TaskFilters as FilterComponent } from "./TaskFilters";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, ListTodo, Loader2 } from "lucide-react";

interface TaskListProps {
  tasks: Task[];
  stats: TaskStats;
  filters: TaskFilters;
  setFilters: (filters: TaskFilters) => void;
  onAddTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Task | null>;
  onUpdateTask: (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => Promise<void>;
  onDeleteTask: (id: string) => Promise<void>;
  onToggleTask: (id: string) => Promise<void>;
  loading?: boolean;
}

export const TaskList = ({ 
  tasks, 
  stats, 
  filters, 
  setFilters, 
  onAddTask, 
  onUpdateTask, 
  onDeleteTask, 
  onToggleTask,
  loading = false
}: TaskListProps) => {
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleCreateTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    await onAddTask(taskData);
    setShowForm(false);
  };

  const handleEditTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingTask) {
      await onUpdateTask(editingTask.id, taskData);
      setEditingTask(null);
      setShowForm(false);
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const handleDeleteTask = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await onDeleteTask(id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Tasks</h2>
          <p className="text-muted-foreground">
            Manage your tasks efficiently and stay organized
          </p>
        </div>
        <Button onClick={() => setShowForm(true)} className="sm:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </Button>
      </div>

      {/* Filters */}
      <FilterComponent filters={filters} onFiltersChange={setFilters} />

      {/* Task Form */}
      {(showForm || editingTask) && (
        <div className="border-b pb-6">
          <TaskForm
            task={editingTask || undefined}
            onSubmit={editingTask ? handleEditTask : handleCreateTask}
            onCancel={handleCancelForm}
          />
        </div>
      )}

      {/* Task Count */}
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="gap-1">
          <ListTodo className="h-3 w-3" />
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </Badge>
        {Object.values(filters).some(Boolean) && (
          <Badge variant="secondary">
            Filtered from {stats.total} total
          </Badge>
        )}
      </div>

      {/* Task Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center space-y-2">
            <Loader2 className="h-6 w-6 animate-spin mx-auto text-primary" />
            <p className="text-sm text-muted-foreground">Loading tasks...</p>
          </div>
        </div>
      ) : tasks.length > 0 ? (
        <div className="grid gap-4">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleStatus={onToggleTask}
              onEdit={(task) => {
                setEditingTask(task);
                setShowForm(true);
              }}
              onDelete={handleDeleteTask}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <ListTodo className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">
            {Object.values(filters).some(Boolean) ? 'No tasks match your filters' : 'No tasks yet'}
          </h3>
          <p className="text-muted-foreground mb-4">
            {Object.values(filters).some(Boolean) 
              ? 'Try adjusting your filters or create a new task'
              : 'Create your first task to get started with organizing your work'
            }
          </p>
          {!Object.values(filters).some(Boolean) && (
            <Button onClick={() => setShowForm(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Task
            </Button>
          )}
        </div>
      )}
    </div>
  );
};