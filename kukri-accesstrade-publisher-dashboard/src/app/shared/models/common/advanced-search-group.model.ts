import { ItemGroup } from './item-group.model';
import { AdvancedSearchGroupType } from './advanced-search-group.type';

export interface AdvancedSearchGroup {
  type: AdvancedSearchGroupType;
  name: string;
  selectorName: string;
  allItemGroups?: ItemGroup[];
  selectedItemGroups?: ItemGroup[];
  fromDate?: string;
  toDate?: string;
  dateRangePickerOptions?: any;
}
