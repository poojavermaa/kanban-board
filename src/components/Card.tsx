import { useState } from 'react';
import { Trash2, GripVertical, Edit2 } from 'lucide-react';
import { useKanban } from '../context/KanbanContext';
import type { Card as CardType } from '../types/kanban';

interface CardProps {
    card: CardType;
    columnColor: string;
}

export function Card({ card, columnColor }: CardProps) {
    const { deleteCard, updateCard } = useKanban();
    const [isEditing, setIsEditing] = useState(false);
    const [editedTitle, setEditedTitle] = useState(card.title);


    const handleBlur = () => {
        setIsEditing(false);
        if (editedTitle.trim() && editedTitle !== card.title) {
            updateCard(card.id, editedTitle.trim());
        } else {
            setEditedTitle(card.title);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleBlur();
        } else if (e.key === 'Escape') {
            setIsEditing(false);
            setEditedTitle(card.title);
        }
    };

    const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('cardId', card.id);
    };

    return (
        <div
            draggable={!isEditing}
            onDragStart={handleDragStart}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3 group hover:shadow-md transition-shadow cursor-move"
        >
            <div className="flex items-start gap-3">
                <div className={`w-1 h-full ${columnColor} rounded-full flex-shrink-0 mt-1`}></div>

                <div className="flex-1 min-w-0">
                    {isEditing ? (
                        <input
                            type="text"
                            value={editedTitle}
                            onChange={(e) => setEditedTitle(e.target.value)}
                            onBlur={handleBlur}
                            onKeyDown={handleKeyDown}
                            className="w-full px-2 py-1 border border-blue-500 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            autoFocus
                        />
                    ) : (
                        <p className="text-gray-800 font-medium">
                            {card.title}
                        </p>
                    )}
                    <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                        <GripVertical size={14} />
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setIsEditing(true)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-500 hover:text-blue-700 flex-shrink-0 cursor-pointer"
                        aria-label="Edit card"
                    >
                        <Edit2 size={16} />
                    </button>
                    <button
                        onClick={() => deleteCard(card.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:text-red-700 flex-shrink-0 cursor-pointer"
                        aria-label="Delete card"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}
