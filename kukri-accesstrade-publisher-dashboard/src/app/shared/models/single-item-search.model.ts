import { Item } from './common';

export class SingleItemSearchDialogData {
    items: Item[];
    placeHolder: string;
    label: string;
    isShowSearchBox: boolean;
    selectedItem?: Item;
}
