import { useKanban } from '../context/KanbanContext';
import { Column } from './Column';

export function KanbanBoard() {
    const { columns } = useKanban();

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
            <div className="max-w-7xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">Kanban Board</h1>
                    <p className="text-gray-600">Organize your tasks with drag and drop</p>
                </header>

                <div className="flex flex-col lg:flex-row gap-6 overflow-x-auto pb-4">
                    {columns.map((column) => (
                        <Column key={column.id} column={column} />
                    ))}
                </div>
            </div>
        </div>
    );
}
