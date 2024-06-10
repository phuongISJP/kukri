import { Injectable } from "@angular/core";
import { BehaviorSubject, Subject } from "rxjs";

@Injectable()
export class PagesService {
    constructor() {

    }

    pageTitle: BehaviorSubject<string> = new BehaviorSubject<string>('');
    pageTitle$ = this.pageTitle.asObservable();

    setPageTitle( title: string ) {
        this.pageTitle.next( title );
    }
}