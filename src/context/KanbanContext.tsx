import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Card, Column } from '../types/kanban';

interface KanbanContextType {
    columns: Column[];
    addCard: (columnId: string, title: string) => void;
    deleteCard: (cardId: string) => void;
    updateCard: (cardId: string, title: string) => void;
    moveCard: (cardId: string, targetColumnId: string, targetIndex: number) => void;
}

const KanbanContext = createContext<KanbanContextType | undefined>(undefined);

const initialColumns: Column[] = [
    {
        id: 'todo',
        title: 'Todo',
        color: 'bg-blue-500',
        cards: [
            { id: '1', title: 'Create initial project plan', columnId: 'todo' },
            { id: '2', title: 'Design landing page', columnId: 'todo' },
            { id: '3', title: 'Review codebase structure', columnId: 'todo' },
        ],
    },
    {
        id: 'in-progress',
        title: 'In Progress',
        color: 'bg-orange-500',
        cards: [
            { id: '4', title: 'Implement authentication', columnId: 'in-progress' },
            { id: '5', title: 'Set up database schema', columnId: 'in-progress' },
            { id: '6', title: 'Fix navbar bugs', columnId: 'in-progress' },
        ],
    },
    {
        id: 'done',
        title: 'Done',
        color: 'bg-green-500',
        cards: [
            { id: '7', title: 'Organize project repository', columnId: 'done' },
            { id: '8', title: 'Write API documentation', columnId: 'done' },
        ],
    },
];

export function KanbanProvider({ children }: { children: ReactNode }) {
    const [columns, setColumns] = useState<Column[]>(initialColumns);

    const addCard = (columnId: string, title: string) => {
        const newCard: Card = {
            id: Date.now().toString(),
            title,
            columnId,
        };

        setColumns((prevColumns) =>
            prevColumns.map((column) =>
                column.id === columnId
                    ? { ...column, cards: [...column.cards, newCard] }
                    : column
            )
        );
    };

    const deleteCard = (cardId: string) => {
        setColumns((prevColumns) =>
            prevColumns.map((column) => ({
                ...column,
                cards: column.cards.filter((card) => card.id !== cardId),
            }))
        );
    };

    const updateCard = (cardId: string, title: string) => {
        setColumns((prevColumns) =>
            prevColumns.map((column) => ({
                ...column,
                cards: column.cards.map((card) =>
                    card.id === cardId ? { ...card, title } : card
                ),
            }))
        );
    };

    const moveCard = (cardId: string, targetColumnId: string, targetIndex: number) => {
        let movedCard: Card | null = null;

        const columnsWithoutCard = columns.map((column) => {
            const cardIndex = column.cards.findIndex((card) => card.id === cardId);
            if (cardIndex !== -1) {
                movedCard = { ...column.cards[cardIndex], columnId: targetColumnId };
                return {
                    ...column,
                    cards: column.cards.filter((card) => card.id !== cardId),
                };
            }
            return column;
        });

        if (!movedCard) return;

        const finalColumns = columnsWithoutCard.map((column) => {
            if (column.id === targetColumnId) {
                const newCards = [...column.cards];
                newCards.splice(targetIndex, 0, movedCard!);
                return { ...column, cards: newCards };
            }
            return column;
        });

        setColumns(finalColumns);
    };

    return (
        <KanbanContext.Provider
            value={{ columns, addCard, deleteCard, updateCard, moveCard }}
        >
            {children}
        </KanbanContext.Provider>
    );
}

export function useKanban() {
    const context = useContext(KanbanContext);
    if (context === undefined) {
        throw new Error('useKanban must be used within a KanbanProvider');
    }
    return context;
}