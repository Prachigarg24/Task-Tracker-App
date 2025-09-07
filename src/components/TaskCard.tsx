import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Task } from "../types/task";
import { 
  Calendar, 
  Edit2, 
  Trash2, 
  Flag,
  CheckCircle2,
  Clock
} from "lucide-react";
import { format, isAfter, isBefore, startOfDay } from "date-fns";

interface TaskCardProps {
  task: Task;
  onToggleStatus: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const categoryColors = {
  work: "bg-category-work/10 text-category-work border-category-work/20",
  personal: "bg-category-personal/10 text-category-personal border-category-personal/20", 
  study: "bg-category-study/10 text-category-study border-category-study/20"
};

const priorityColors = {
  high: "text-priority-high",
  medium: "text-priority-medium",
  low: "text-priority-low"
};

export const TaskCard = ({ task, onToggleStatus, onEdit, onDelete }: TaskCardProps) => {
  const isOverdue = task.dueDate && 
    task.status === 'pending' && 
    isBefore(startOfDay(task.dueDate), startOfDay(new Date()));
  
  const isDueToday = task.dueDate && 
    format(task.dueDate, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');

  return (
    <Card className={`p-4 transition-all hover:shadow-md ${
      task.status === 'completed' ? 'opacity-75' : ''
    } ${isOverdue ? 'border-destructive/50' : ''}`}>
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start gap-3">
          <Checkbox 
            checked={task.status === 'completed'}
            onCheckedChange={() => onToggleStatus(task.id)}
            className="mt-1"
          />
          <div className="flex-1 min-w-0">
            <h3 className={`font-medium ${
              task.status === 'completed' ? 'line-through text-muted-foreground' : ''
            }`}>
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-muted-foreground mt-1">
                {task.description}
              </p>
            )}
          </div>
        </div>

        {/* Metadata */}
        <div className="flex items-center gap-2 flex-wrap">
          <Badge 
            variant="outline" 
            className={categoryColors[task.category]}
          >
            {task.category}
          </Badge>
          
          <div className="flex items-center gap-1">
            <Flag className={`h-3 w-3 ${priorityColors[task.priority]}`} />
            <span className="text-xs text-muted-foreground capitalize">
              {task.priority}
            </span>
          </div>

          {task.dueDate && (
            <div className={`flex items-center gap-1 text-xs ${
              isOverdue ? 'text-destructive' : 
              isDueToday ? 'text-warning' : 'text-muted-foreground'
            }`}>
              <Calendar className="h-3 w-3" />
              <span>{format(task.dueDate, 'MMM dd, yyyy')}</span>
              {isOverdue && <Badge variant="destructive" className="text-xs py-0">Overdue</Badge>}
              {isDueToday && !isOverdue && <Badge variant="outline" className="text-xs py-0">Due Today</Badge>}
            </div>
          )}

          {task.status === 'completed' && (
            <div className="flex items-center gap-1 text-xs text-success">
              <CheckCircle2 className="h-3 w-3" />
              <span>Completed</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t">
          <div className="text-xs text-muted-foreground">
            Updated {format(task.updatedAt, 'MMM dd')}
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(task)}
              className="h-8 w-8 p-0"
            >
              <Edit2 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(task.id)}
              className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};