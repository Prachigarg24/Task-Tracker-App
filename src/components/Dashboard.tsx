import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Task, TaskStats } from "../types/task";
import { CheckCircle, Clock, AlertTriangle, ListTodo } from "lucide-react";
import { format } from "date-fns";
import heroImage from "@/assets/dashboard-hero.jpg";

interface DashboardProps {
  stats: TaskStats;
  recentTasks: Task[];
}

const StatCard = ({ 
  title, 
  value, 
  icon: Icon, 
  variant = "default" 
}: {
  title: string;
  value: number;
  icon: typeof ListTodo;
  variant?: "default" | "success" | "warning" | "destructive";
}) => {
  const variants = {
    default: "bg-primary/10 text-primary",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning", 
    destructive: "bg-destructive/10 text-destructive"
  };

  return (
    <Card className="p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${variants[variant]}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Card>
  );
};

export const Dashboard = ({ stats, recentTasks }: DashboardProps) => {
  const completedTasks = recentTasks.filter(task => task.status === 'completed').slice(0, 3);
  const pendingTasks = recentTasks.filter(task => task.status === 'pending').slice(0, 3);
  const overdueTasks = recentTasks.filter(task => 
    task.status === 'pending' && 
    task.dueDate && 
    new Date(task.dueDate) < new Date()
  ).slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-primary/10 to-primary/5 p-8">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Task Tracker Dashboard</h1>
          <p className="text-muted-foreground max-w-md">
            Complete overview of your tasks - stay organized and productive!
          </p>
        </div>
        <div className="absolute top-0 right-0 h-full w-1/3 opacity-20">
          <img 
            src={heroImage} 
            alt="Dashboard hero" 
            className="h-full w-full object-cover object-left"
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Tasks"
          value={stats.total}
          icon={ListTodo}
          variant="default"
        />
        <StatCard
          title="Completed"
          value={stats.completed}
          icon={CheckCircle}
          variant="success"
        />
        <StatCard
          title="Pending"
          value={stats.pending}
          icon={Clock}
          variant="default"
        />
        <StatCard
          title="Overdue"
          value={stats.overdue}
          icon={AlertTriangle}
          variant="destructive"
        />
      </div>

      {/* Task Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Completed Tasks */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="h-5 w-5 text-success" />
            <h3 className="text-lg font-semibold">Recently Completed</h3>
            <Badge variant="secondary">{stats.completed}</Badge>
          </div>
          <div className="space-y-3">
            {completedTasks.length > 0 ? (
              completedTasks.map(task => (
                <div key={task.id} className="p-3 bg-success/5 rounded-lg border border-success/20">
                  <p className="font-medium text-sm line-through text-muted-foreground">{task.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">{task.category}</Badge>
                    <span className="text-xs text-success">✓ Completed</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No completed tasks yet</p>
            )}
          </div>
        </Card>

        {/* Pending Tasks */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Pending Tasks</h3>
            <Badge variant="secondary">{stats.pending}</Badge>
          </div>
          <div className="space-y-3">
            {pendingTasks.length > 0 ? (
              pendingTasks.map(task => (
                <div key={task.id} className="p-3 bg-primary/5 rounded-lg border border-primary/20">
                  <p className="font-medium text-sm">{task.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">{task.category}</Badge>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${
                        task.priority === 'high' ? 'text-priority-high' :
                        task.priority === 'medium' ? 'text-priority-medium' : 'text-priority-low'
                      }`}
                    >
                      {task.priority}
                    </Badge>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No pending tasks</p>
            )}
          </div>
        </Card>

        {/* Overdue Tasks */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <h3 className="text-lg font-semibold">Overdue Tasks</h3>
            <Badge variant="destructive">{stats.overdue}</Badge>
          </div>
          <div className="space-y-3">
            {overdueTasks.length > 0 ? (
              overdueTasks.map(task => (
                <div key={task.id} className="p-3 bg-destructive/5 rounded-lg border border-destructive/20">
                  <p className="font-medium text-sm">{task.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">{task.category}</Badge>
                    <span className="text-xs text-destructive">
                      Due: {task.dueDate && format(task.dueDate, 'MMM dd')}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-2">
                <p className="text-sm text-success">🎉 No overdue tasks!</p>
                <p className="text-xs text-muted-foreground">Great job staying on track</p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Quick Stats */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Overview</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Completion Rate</span>
            <Badge variant="secondary">
              {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Active Tasks</span>
            <Badge variant="outline">{stats.pending}</Badge>
          </div>
          {stats.overdue > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Need Attention</span>
              <Badge variant="destructive">{stats.overdue} overdue</Badge>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};