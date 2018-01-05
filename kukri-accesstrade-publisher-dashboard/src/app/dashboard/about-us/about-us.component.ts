import { Component } from '@angular/core';

import { AboutUsContact } from '../../shared/models';
import { env } from '../../../environments/environment';
import { DomSanitizer } from '@angular/platform-browser';

@Component( {
    templateUrl: 'about-us.component.html'
})

export class AboutUsComponent {

    aboutUs: AboutUsContact;

    constructor(public sanitizer: DomSanitizer) {
    }

    ngOnInit() {
        this.aboutUs = new AboutUsContact;
        this.aboutUs.name = env.companyName;
        this.aboutUs.website = env.companyWebsite;
        this.aboutUs.phone = env.companyPhone;
        this.aboutUs.email = env.companyContactEmail;
        this.aboutUs.facebook = env.companyFacebook;
        this.aboutUs.twitterHandle = env.companyTwitterHandle;
        this.aboutUs.twitterLink = env.companyTwitterLink;
        this.aboutUs.firstAddress = env.companyFirstAddress;
        this.aboutUs.firstMapSource = env.companyFirstMapSource;
        this.aboutUs.secondAddress = env.companySecondAddress;
        this.aboutUs.secondMapSource = env.companySecondMapSource;
    }
}
