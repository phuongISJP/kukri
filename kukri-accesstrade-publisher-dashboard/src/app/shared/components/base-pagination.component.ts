import { pageSizes, tablePageSizes } from "../constants";
import { ItemGroup } from "../models";

export class BasePaginationComponent<T> {
    data: T[];
    currentPageSize: number = tablePageSizes[0];
    currentPage: number = 1;
    firstText: string = 'First';
    lastText: string = 'Last';
    showFrom: number = 0;
    showTo: number = 0;
    pageSizes = pageSizes;
    selectedPageSize: ItemGroup = this.pageSizes[0];
    isChecked: boolean = false;
    allItemsCount: number;
    allComplete: boolean = false;

    constructor() { }

    onPageSizeChanged(selectedPageSize: ItemGroup) {
        this.selectedPageSize = selectedPageSize;
        let pageSize = this.selectedPageSize.value as number;
        this.setTablePageSize(pageSize);
    }

    setTablePageSize(size: number): void {
        this.currentPageSize = size;
        this.setPage(1);
    }
    pageChanged(event: any): void {
        if (this.currentPage != event.currentPage) {
            this.setPage(event.currentPage);
        }
    };

    setPage(pageNo: number): void {
        this.currentPage = pageNo;
        this.setCurrentPageData();
    };
    
    setCurrentPageData() { }

    setPagination() {
        let pageSize = this.selectedPageSize.value as number;
        this.showFrom = (this.currentPage - 1) * pageSize + 1;
        this.showTo = (this.showFrom + pageSize - 1) > this.allItemsCount ? this.allItemsCount : (this.showFrom + pageSize - 1);
        this.allComplete = false;
        this.isChecked = false;
    }


    setAll(completed: boolean) {
        this.allComplete = completed;
        this.isChecked = completed;
        if (this.data == null) {
            return;
        }
        this.data.forEach((t: any) => t.completed = completed);
    }
    updateAllComplete() {
        this.allComplete = this.data != null && this.data.every((t: any) => t.completed);
        this.isChecked = this.data != null && this.data.some((summary: any) => summary.completed);
    }

    someComplete() {
        if (this.data == null) {
            return false;
        }
        return (
            this.data.filter((t: any) => t.completed).length > 0 && !this.allComplete
        );
    }
}