import { fadeInOutAnimation } from '../../shared/animations/index';
import { Component } from '@angular/core';
import { BaseComponent } from '../../shared/components/base.component'
import { Router, Scroll } from '@angular/router';
import { ViewportScroller } from '@angular/common';
import { filter } from 'rxjs/operators';
@Component( {
    templateUrl: 'home.component.html',
    styleUrls: ['./home.component.css', '../product-search/search-box.css'],
    animations: [fadeInOutAnimation],
    host: { '[@fadeInOutAnimation]': '' }
})

export class HomeComponent extends BaseComponent {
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
        setTimeout(() => this.hideLoader(), 1000 );
    }

    public blogSlideConfig: any = {
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding: '20%',
        responsive: [{
            breakpoint: 1200,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1
            }
        }
        ]
    };

    public blog = [{
            image: 'https://contents.mediadecathlon.com/p431620/k$d605f51ea0aec445128f0b620372afd4/ao-thun-ngan-tay-leo-nui-da-ngoai-techfresh-50-cho-nam-xam-sam.jpg?&amp;f=350x150',
            date: '25 January 2018',
            title: 'Lorem ipsum dolor sit consectetur adipiscing elit,',
            by: 'John Dio'
        }, {
            image: 'https://contents.mediadecathlon.com/p431620/k$d605f51ea0aec445128f0b620372afd4/ao-thun-ngan-tay-leo-nui-da-ngoai-techfresh-50-cho-nam-xam-sam.jpg?&amp;f=350x150',
            date: '26 January 2018',
            title: 'Lorem ipsum dolor sit consectetur adipiscing elit,',
            by: 'John Dio'
        }, {
            image: 'https://contents.mediadecathlon.com/p431620/k$d605f51ea0aec445128f0b620372afd4/ao-thun-ngan-tay-leo-nui-da-ngoai-techfresh-50-cho-nam-xam-sam.jpg?&amp;f=350x150',
            date: '27 January 2018',
            title: 'Lorem ipsum dolor sit consectetur adipiscing elit,',
            by: 'John Dio'
        }, {
            image: 'https://contents.mediadecathlon.com/p431620/k$d605f51ea0aec445128f0b620372afd4/ao-thun-ngan-tay-leo-nui-da-ngoai-techfresh-50-cho-nam-xam-sam.jpg?&amp;f=350x150',
            date: '28 January 2018',
            title: 'Lorem ipsum dolor sit consectetur adipiscing elit,',
            by: 'John Dio'
        }]

    public openSearch() {
        this.router.navigate( ['/dashboard/product-search'] );
    }
}
