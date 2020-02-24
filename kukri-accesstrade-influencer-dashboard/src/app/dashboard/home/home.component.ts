import { AfterViewChecked, Component, Inject, OnInit } from '@angular/core';
import { BaseComponent } from '../../shared/components/base.component'
import { Router, Scroll } from '@angular/router';
import { ViewportScroller, Location } from '@angular/common';
import { filter, map, pairwise, tap, throttleTime } from 'rxjs/operators';
import { fromEvent } from 'rxjs';
@Component( {
    templateUrl: 'home.component.html',
    styleUrls: ['./home.component.css']
})

export class HomeComponent extends BaseComponent {
    public loading = false;
    public loaded = false;
    public scrolled = false;

    private scrollY = 0;
    private page = 1;
    private limit = 20;
    constructor(private loc: Location, private router: Router, private viewportScroller: ViewportScroller) {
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
