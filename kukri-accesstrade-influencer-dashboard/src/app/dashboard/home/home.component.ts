import { fadeInOutAnimation } from '../../shared/animations/index';
import { Component } from '@angular/core';
import { BaseComponent } from '../../shared/components/base.component'
import { Router, Scroll } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { filter } from 'rxjs/operators';

const defaultImageUrl = 'https://contents.mediadecathlon.com/p1800842/k$6765acac865b869ed3a09c0be4f9da42/mh150-men-s-modular-mountain-trekking-pants-grey.jpg?&f=200x200';

@Component( {
    templateUrl: 'home.component.html',
    styleUrls: ['./home.component.css', '../product-search/search-box.css'],
    animations: [fadeInOutAnimation],
    host: { '[@fadeInOutAnimation]': '' }
})

export class HomeComponent extends BaseComponent {
    public blog;
    constructor( private router: Router, private viewportScroller: ViewportScroller ) {
        super();
        this.router.events.pipe( filter( e => e instanceof Scroll ) ).subscribe(( e: any ) => {
            setTimeout(() => {
                this.viewportScroller.scrollToPosition( e.position ? e.position : [0, 0] );
            });
        });
    }
    ngOnInit() {
        this.showLoader();
        this.blog = this.blogdata;
        setTimeout(() => this.hideLoader(), 1000 );
    }

    public blogSlideConfig: any = {
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding: '20%'
    };

    private blogdata = [{
            image: defaultImageUrl,
            date: '25 January 2018',
            title: 'Lorem ipsum dolor sit consectetur adipiscing elit,',
            by: 'John Dio'
        }, {
            image: defaultImageUrl,
            date: '26 January 2018',
            title: 'Lorem ipsum dolor sit consectetur adipiscing elit,',
            by: 'John Dio'
        }, {
            image: defaultImageUrl,
            date: '27 January 2018',
            title: 'Lorem ipsum dolor sit consectetur adipiscing elit,',
            by: 'John Dio'
        }, {
            image: defaultImageUrl,
            date: '28 January 2018',
            title: 'Lorem ipsum dolor sit consectetur adipiscing elit,',
            by: 'John Dio'
        }]

    public openSearch() {
        this.router.navigate( ['/dashboard/product-search'] );
    }
}
