import { Injectable } from '@angular/core';
import { Subject } from 'rxjs/Subject';

@Injectable()
export class ScrollService {
    private isAvailable = new Subject<boolean>();
    scroll = this.isAvailable.asObservable();

    enable() {
        this.isAvailable.next(true);
    }

    disable() {
        this.isAvailable.next(false);
    }
}