import { fadeInOutAnimation } from '../../shared/animations/index';
import { Component, OnInit } from '@angular/core';
import { BaseComponent } from '../../shared/components/base.component';
import { PublisherAccountService } from '../../shared/services';
import { AcademyPost } from '../../shared/models';
import { Router } from '@angular/router';

const defaultImageUrl = 'https://contents.mediadecathlon.com/p1800842/k$6765acac865b869ed3a09c0be4f9da42/mh150-men-s-modular-mountain-trekking-pants-grey.jpg';

@Component( {
    templateUrl: 'home.component.html',
    styleUrls: ['./home.component.css', '../product-search/search-box.css'],
    animations: [fadeInOutAnimation],
    host: { '[@fadeInOutAnimation]': '' }
})

export class HomeComponent extends BaseComponent implements OnInit {
    readonly blogSlideConfig: any = {
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding: '20%'
    };
    academySeeMoreUrl = '';
    shareSponsoredAdLinkPost = new AcademyPost( 'assets/images/accesstrade-academy.png', '', 'How to share sponsored ad link in Facebook?' );
    academyData = [this.shareSponsoredAdLinkPost];

    constructor( private router: Router, private publisherAccountService: PublisherAccountService ) {
        super();
    }

    ngOnInit() {
        this.showLoader();
        this.publisherAccountService.generateSingleSignOnKey().subscribe(( res: string ) => {
            const aes256Secret = res;
            this.academySeeMoreUrl = `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=influencer-marketing-19`;
            this.shareSponsoredAdLinkPost.link = `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=how-to-share-sponsored-ad-link-in-facebook-2519`;
            this.hideLoader();
        });
    }

    public openSearch() {
        this.router.navigate( ['/dashboard/product-search'] );
    }
}
