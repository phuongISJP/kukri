export interface FilterTab {
  name: string;
  key: string;
  selected: boolean;
  disabled?: boolean;
}

export interface DynamicColumn {
  name: string;
  key: string;
  sourceField: string;
}
