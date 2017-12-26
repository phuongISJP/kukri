import { Component } from '@angular/core';

import { LocalizationService } from '../../shared/services';
import { AboutUsContact } from '../../shared/models';
import { env } from '../../../environments/environment';
import { DomSanitizer } from '@angular/platform-browser';

@Component( {
    templateUrl: 'about-us.component.html'
})

export class AboutUsComponent {

    aboutUs: AboutUsContact;
    country: string = env.countryCode;

    // Others
    isLoading: boolean;

    constructor(private localizationService: LocalizationService, public sanitizer: DomSanitizer) {
    }

    ngOnInit() {
        this.isLoading = true;

        this.aboutUs = new AboutUsContact;
        this.aboutUs.name = env.aboutUsPageName;
        this.aboutUs.website = env.aboutUsPageWebsite;
        this.aboutUs.phone = env.aboutUsPagePhone;
        this.aboutUs.email = env.aboutUsPageEmail;
        this.aboutUs.facebook = env.aboutUsPageFacebook;
        this.aboutUs.twitterHandle = env.aboutUsPageTwitterHandle;
        this.aboutUs.twitterLink = env.aboutUsPageTwitterLink;
        this.aboutUs.mainAddress = env.aboutUsPageAddress;
        this.aboutUs.map = env.aboutUsPageMap;

        if (env.countryCode == 'VN') {
            this.aboutUs.branchAddress = 'VP TP HỒ CHÍ MINH Số 927/1, đường CMT8, Phường 7, Quận Tân Bình, Tp Hồ Chí Minh';
        }

        this.isLoading = false;
    }
}
