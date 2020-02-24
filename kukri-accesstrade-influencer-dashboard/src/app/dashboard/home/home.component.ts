import { Component } from '@angular/core';
import { BaseComponent } from '../../shared/components/base.component'
import { Router, Scroll } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { filter } from 'rxjs/operators';
@Component( {
    templateUrl: 'home.component.html',
    styleUrls: ['./home.component.css']
})

export class HomeComponent extends BaseComponent {
    constructor(private router: Router, private viewportScroller: ViewportScroller) {
        super();
        this.router.events.pipe(filter(e => e instanceof Scroll)).subscribe((e: any) => {
          setTimeout(() => {
            if (e.position) {
              this.viewportScroller.scrollToPosition(e.position);
            } else {
              this.viewportScroller.scrollToPosition([0, 0]);
            }
          });
        });
      }
    ngOnInit() {
        this.showLoader();
        setTimeout(() => this.hideLoader(), 1000 );
    }
}
