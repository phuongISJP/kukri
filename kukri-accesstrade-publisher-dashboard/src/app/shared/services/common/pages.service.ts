import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable()
export class PagesService {
    constructor() {

    }

    pageTitle: BehaviorSubject<string> = new BehaviorSubject<string>('');
    pageTitle$ = this.pageTitle.asObservable();
}