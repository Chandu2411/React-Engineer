import { CheckSquare } from 'lucide-react';
import AddTaskForm from './components/AddTaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import { useTaskStore } from './store/taskStore';

export default function App() {
  const tasks = useTaskStore((s) => s.tasks);
  const done = tasks.filter((t) => t.done).length;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-lg mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
              <CheckSquare size={18} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">TaskFlow</h1>
          </div>
          {tasks.length > 0 && (
            <p className="text-sm text-slate-500 ml-12">
              {done} of {tasks.length} task{tasks.length !== 1 ? 's' : ''} completed
            </p>
          )}
        </div>

        {/* Progress bar */}
        {tasks.length > 0 && (
          <div className="mb-6 h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${(done / tasks.length) * 100}%` }}
            />
          </div>
        )}

        {/* Add form */}
        <div className="mb-4">
          <AddTaskForm />
        </div>

        {/* Filter */}
        <div className="mb-4">
          <FilterBar />
        </div>

        {/* Task list */}
        <TaskList />
      </div>
    </div>
  );
}
