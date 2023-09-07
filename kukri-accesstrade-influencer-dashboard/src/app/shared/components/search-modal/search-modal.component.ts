import {AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {initialize} from "./search-initial-script";

@Component({
    selector: 'app-search-modal',
    templateUrl: './search-modal.component.html',
    styleUrls: ['./search-modal.component.scss']
})
export class SearchModalComponent implements OnInit, AfterViewInit{
    @Output() inputKeyword: EventEmitter<string> = new EventEmitter<string>();
    @Input() elementId: string = '';
    @Input() placeholder: string = '';
    @ViewChild('searchInput', {static: false}) searchInput: ElementRef;
    keyword: string;

    constructor(

    ) {
    }

    ngOnInit(): void {

    }

    ngAfterViewInit() {
        initialize();
    }

    redirectSearch(keyword: any) {
        this.inputKeyword.emit(keyword);
    }

    clearSearch() {
        this.keyword = '';
        this.searchInput.nativeElement.focus();
        document.getElementById('clearSearch').style.display = 'none';
    }
}
