import {
    Component,
    EventEmitter,
    Input,
    Output,
    OnInit,
    OnChanges,
    SimpleChanges,
    ElementRef,
    HostListener
} from '@angular/core';

@Component({
    selector: 'custom-pagination',
    templateUrl: './custom-pagination.component.html',
    styleUrls: ['./custom-pagination.component.scss']
})
export class CustomPaginationComponent implements OnInit, OnChanges {
    @Input() currentPage: number = 1;
    @Input() totalItems: number = 0;
    @Input() pageSize: number = 10;
    @Input() pageSizeOptions: number[] = [10, 25, 50, 100];
    @Input() showPageSizeSelector: boolean = true;
    @Input() maxVisiblePages: number = 5;
    @Input() itemLabel: string = 'items';

    @Output() pageChange = new EventEmitter<number>();
    @Output() pageSizeChange = new EventEmitter<number>();

    pageSizeOpen: boolean = false;

    constructor(private eRef: ElementRef) { }

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent) {
        if (!this.eRef.nativeElement.contains(event.target)) {
            this.pageSizeOpen = false;
        }
    }

    @HostListener('document:keydown.escape', ['$event'])
    onEscape(event: KeyboardEvent) {
        if (this.pageSizeOpen) {
            event.preventDefault();
            this.pageSizeOpen = false;
        }
    }

    ngOnInit(): void {
    }

    togglePageSizeDropdown(): void {
        this.pageSizeOpen = !this.pageSizeOpen;
    }

    onSelectPageSize(option: number): void {
        this.onPageSizeChange(option);
        this.pageSizeOpen = false;
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes.totalItems || changes.pageSize) {
            const totalPages = this.getTotalPages();
            if (this.currentPage > totalPages && totalPages > 0) {
                this.currentPage = totalPages;
                this.pageChange.emit(this.currentPage);
            }
        }
    }

    getTotalPages(): number {
        if (this.pageSize <= 0) {
            return 0;
        }
        return Math.ceil(this.totalItems / this.pageSize);
    }

    getFromIndex(): number {
        if (this.totalItems === 0) return 0;
        return (this.currentPage - 1) * this.pageSize + 1;
    }

    getToIndex(): number {
        const toIndex = this.currentPage * this.pageSize;
        return toIndex > this.totalItems ? this.totalItems : toIndex;
    }

    onPageSizeChange(newPageSize: number): void {
        this.pageSize = newPageSize;
        this.currentPage = 1;
        this.pageSizeChange.emit(newPageSize);
    }

    goToFirstPage(): void {
        if (this.currentPage !== 1) {
            this.goToPage(1);
        }
    }


    goToPreviousPage(): void {
        if (this.currentPage > 1) {
            this.goToPage(this.currentPage - 1);
        }
    }

    goToNextPage(): void {
        if (this.currentPage < this.getTotalPages()) {
            this.goToPage(this.currentPage + 1);
        }
    }

    goToLastPage(): void {
        const lastPage = this.getTotalPages();
        if (this.currentPage !== lastPage) {
            this.goToPage(lastPage);
        }
    }


    goToPage(page: number): void {
        if (page !== this.currentPage && page >= 1 && page <= this.getTotalPages()) {
            this.currentPage = page;
            this.pageChange.emit(page);
        }
    }

    getVisiblePages(): number[] {
        const totalPages = this.getTotalPages();
        const pages: number[] = [];

        if (totalPages <= this.maxVisiblePages) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            let startPage = Math.max(1, this.currentPage - Math.floor(this.maxVisiblePages / 2));
            let endPage = Math.min(totalPages, startPage + this.maxVisiblePages - 1);

            if (endPage - startPage + 1 < this.maxVisiblePages) {
                startPage = Math.max(1, endPage - this.maxVisiblePages + 1);
            }

            for (let i = startPage; i <= endPage; i++) {
                pages.push(i);
            }
        }

        return pages;
    }


    isFirstPage(): boolean {
        return this.currentPage === 1;
    }

    isLastPage(): boolean {
        return this.currentPage === this.getTotalPages();
    }

    hasPages(): boolean {
        return this.getTotalPages() > 1;
    }
}
