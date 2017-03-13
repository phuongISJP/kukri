import { Injectable } from '@angular/core';
import { Subject }    from 'rxjs/Subject';

@Injectable()
export class ScrollService {
  private scrollSource = new Subject<boolean>();
  scroll= this.scrollSource.asObservable();
  
  changeScrollStyle( isModalOpened: boolean ) {
    this.scrollSource.next(isModalOpened);
  }
}