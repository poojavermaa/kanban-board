import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useKanban } from '../context/KanbanContext';
import type { Column as ColumnType } from '../types/kanban';
import { Card } from './Card';

interface ColumnProps {
    column: ColumnType;
}

export function Column({ column }: ColumnProps) {
    const { addCard, moveCard } = useKanban();
    const [isAdding, setIsAdding] = useState(false);
    const [newCardTitle, setNewCardTitle] = useState('');
    const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

    const handleAddCard = () => {
        if (newCardTitle.trim()) {
            addCard(column.id, newCardTitle.trim());
            setNewCardTitle('');
            setIsAdding(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleAddCard();
        } else if (e.key === 'Escape') {
            setIsAdding(false);
            setNewCardTitle('');
        }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>, index: number) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        setDragOverIndex(index);
    };

    const handleDragLeave = () => {
        setDragOverIndex(null);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>, index: number) => {
        e.preventDefault();
        const cardId = e.dataTransfer.getData('cardId');
        if (cardId) {
            moveCard(cardId, column.id, index);
        }
        setDragOverIndex(null);
    };

    const handleColumnDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleColumnDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const cardId = e.dataTransfer.getData('cardId');
        if (cardId) {
            moveCard(cardId, column.id, column.cards.length);
        }
        setDragOverIndex(null);
    };

    return (
        <div className="bg-white rounded-lg p-4 flex flex-col min-w-[300px] max-w-[400px] w-full">
            <div className={`${column.color} rounded-lg p-4 mb-4 flex items-center justify-between`}>
                <div className="flex items-center gap-2">
                    <h2 className="text-white font-semibold text-lg">{column.title}</h2>
                    <span className="bg-white bg-opacity-30 text-gray-900 text-sm font-medium px-2 py-0.5 rounded-full">
                        {column.cards.length}
                    </span>
                </div>
                <button
                    onClick={() => setIsAdding(true)}
                    className="bg-white bg-opacity-20 hover:bg-opacity-30 text-gray-900 cursor-pointer rounded p-1 transition-colors"
                    aria-label="Add card"
                >
                    <Plus size={20} />
                </button>
            </div>

            <button
                onClick={() => setIsAdding(true)}
                className="w-full text-left text-gray-600 hover:text-gray-800 font-medium mb-4 flex items-center gap-2 px-2 py-2 hover:bg-gray-100 rounded cursor-pointer transition-colors"
            >
                <Plus size={18} />
                <span>Add Card</span>
            </button>

            {isAdding && (
                <div className="mb-3">
                    <input
                        type="text"
                        value={newCardTitle}
                        onChange={(e) => setNewCardTitle(e.target.value)}
                        onBlur={handleAddCard}
                        onKeyDown={handleKeyDown}
                        placeholder="Enter card title..."
                        className="w-full px-4 py-3 border-2 border-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                        autoFocus
                    />
                </div>
            )}

            <div
                className="flex-1 space-y-0 min-h-[200px]"
                onDragOver={handleColumnDragOver}
                onDrop={handleColumnDrop}
            >
                {column.cards.map((card, index) => (
                    <div key={card.id}>
                        {dragOverIndex === index && (
                            <div className="h-2 bg-blue-300 rounded mb-3"></div>
                        )}
                        <div
                            onDragOver={(e) => handleDragOver(e, index)}
                            onDragLeave={handleDragLeave}
                            onDrop={(e) => handleDrop(e, index)}
                        >
                            <Card card={card} columnColor={column.color} />
                        </div>
                    </div>
                ))}
                {dragOverIndex === column.cards.length && (
                    <div className="h-2 bg-blue-300 rounded"></div>
                )}
            </div>
        </div>
    );
}
