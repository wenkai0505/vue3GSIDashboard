export interface TableColumn {
    name: string;
    required?: boolean;
    label: string;
    align?: 'left' | 'right' | 'center';
    field: string;
    sortable?: boolean;
    searchable?: boolean;
    inputType?: 'text' | 'number' | 'date' | 'select';
    options?: string[];
}
