export interface Column {
  field: string;
  header: string;
  sort?: boolean;
  filter?: boolean;
  filterType?: 'numeric' | 'text';
}
