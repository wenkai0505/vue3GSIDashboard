export interface TableColumn {
    name: string;
    required?: boolean;
    label: string;
    align?: 'left' | 'right' | 'center';
    field: string;
    sortable?: boolean;
    searchLabel?: string;
    searchable?: boolean;
    inputType?: 'text' | 'number' | 'date' | 'select';
    options?: string[];
    dataType?: 'string' | 'decimal' | 'date' | 'switch' | 'custom';
}


export interface SearchColumn {
    name: string;
    required?: boolean;
    label: string;
    align?: 'left' | 'right' | 'center';
    field: string;
    searchable?: boolean;
    inputType?: 'text' | 'number' | 'date' | 'select';
    options?: string[];
}
export interface SearchFormData {
    [key: string]: any;
}