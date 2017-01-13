export class Category {
  id: number;
  name: string;
}

export interface CategoryGroup {
    key: string;
    value: Category[];
}
