import {Component, Input, Output, EventEmitter, OnInit} from "@angular/core";
import {NgModel, ControlValueAccessor} from "@angular/forms";

@Component({
    selector:'ng-pagination',
    templateUrl: 'pagination.component.html'
})
export class PaginationComponent implements ControlValueAccessor, OnInit{
    @Input("previous-text") previousText:string;
    @Input("next-text") nextText:string;
    @Input("first-text") firstText:string;
    @Input("last-text") lastText:string;
    @Input("totalItems") totalItems:number;
    @Input("currentPage") cPage:number;
    @Input("maxSize") pageSize:number;
    @Input("boundaryLinks") boundaryLinks:boolean;
    @Output("pageChanged") pageChanged = new EventEmitter();
    currentPage:number;
    pageList:Array<number> = [];
    private onChange: Function;
    private onTouched: Function;
    private selectedPage: number;
    private nextItem: number;
    private previousItem: number;
    private nextItemValid: boolean;
    private previousItemValid: boolean;

    constructor(private pageChangedNgModel: NgModel) {
        this.pageChangedNgModel.valueAccessor = this;

    }
    ngOnInit() {
        console.log(this.pageSize);
        this.doPaging();
    }
    doPaging() {
        this.pageList = [];
        let i:number,count:number;
        this.selectedPage = this.currentPage;
        let remaining = this.totalItems % this.pageSize;
        let totalSize =((this.totalItems-remaining) / this.pageSize)+(remaining ===0 ? 0 : 1);
        for ( i = (this.currentPage), count=0; i<= totalSize && count<this.pageSize; i++, count++) {
            this.pageList.push(i);
        }
        //next validation
        if(i-1<totalSize) {
            this.nextItemValid = true;
            this.nextItem = i;
        }else {
            this.nextItemValid = false;
        }
        //previous validation
        if((this.currentPage) >1) {
            this.previousItemValid = true;
            this.previousItem = (this.currentPage*this.pageSize)-1;
        }else {
            this.previousItemValid = false;
        }
    }
    setCurrentPage(pageNo:number) {
        this.selectedPage = pageNo;
        this.pageChangedNgModel.viewToModelUpdate(pageNo);
        this.pageChangeListener();
    }
    firstPage() {
        this.currentPage = 1;
        this.pageChangedNgModel.viewToModelUpdate(1);
        this.pageChangeListener();
        this.doPaging()
    }
    lastPage() {
        let totalPages = (this.totalItems / this.pageSize);
        let lastPage = (totalPages) - (totalPages % this.pageSize === 0 ? this.pageSize : totalPages % this.pageSize)+1;
        this.currentPage = lastPage;
        this.pageChangedNgModel.viewToModelUpdate(lastPage);
        this.pageChangeListener();
        this.doPaging()
    }
    nextPage(pageNo:number) {
        this.currentPage = pageNo;
        this.pageChangedNgModel.viewToModelUpdate(pageNo);
        this.pageChangeListener();
        this.doPaging()
    }
    previousPage(pageNo:number) {
        let temp = pageNo - this.pageSize;
        this.currentPage = temp > 0 ?temp: 1;
        this.pageChangedNgModel.viewToModelUpdate(this.currentPage);
        this.pageChangeListener();
        this.doPaging();
    }
    writeValue(value: string): void {
        if (!value && value != '0') return;
        this.setValue(value);
    }

    registerOnChange(fn: (_: any) => {}): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: (_: any) => {}): void {
        this.onTouched = fn;
    }
    setValue(currentValue:any){
        this.currentPage = currentValue;
        this.doPaging();
    }
    pageChangeListener() {
        this.pageChanged.emit({
            currentPage: this.selectedPage
        })
    }
}