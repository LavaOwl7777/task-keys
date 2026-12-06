import { KeyboardEvent, useState } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const [items, setItems] = useState(props.initialData);
    const [editingId, setEditingId] = useState<number | null>(null);

    const sorted = [...items].sort((a, b) =>
        props.sorting === 'ASC' ? a.id - b.id : b.id - a.id,
    );

    const saveEditing = (id: number, value: string) => {
        setItems(
            items.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          name: value,
                      }
                    : item,
            ),
        );
        setEditingId(null);
    };

    const handleKeyDown = (
        event: KeyboardEvent<HTMLInputElement>,
        id: number,
    ) => {
        if (event.key === 'Enter') {
            saveEditing(id, event.currentTarget.value);
        } else if (event.key === 'Escape') {
            setEditingId(null);
        }
    };

    return (
        <ul>
            {sorted.map((item) => (
                <li key={item.id}>
                    {editingId === item.id ? (
                        <input
                            autoFocus
                            defaultValue={item.name}
                            onKeyDown={(event) => handleKeyDown(event, item.id)}
                        />
                    ) : (
                        <span onClick={() => setEditingId(item.id)}>
                            {item.name}
                        </span>
                    )}
                </li>
            ))}
        </ul>
    );
}
