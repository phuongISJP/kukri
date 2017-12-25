import { Component } from '@angular/core';

import { LocalizationService } from '../../shared/services';
import { AboutUsContact } from '../../shared/models';
import { AboutUsBranchDetails } from '../../shared/constants'

@Component( {
    templateUrl: 'about-us.component.html'
})

export class AboutUsComponent {

    aboutUsTH: AboutUsContact;
    aboutUsID: AboutUsContact;
    aboutUsVN: AboutUsContact;

    // Others
    isLoading: boolean;

    constructor(private localizationService: LocalizationService) {
    }

    ngOnInit() {
        this.isLoading = true;

        this.aboutUsTH = new AboutUsContact;
        this.aboutUsTH.name = AboutUsBranchDetails.THname;
        this.aboutUsTH.website = AboutUsBranchDetails.THwebsite;
        this.aboutUsTH.phone = AboutUsBranchDetails.THphone;
        this.aboutUsTH.email = AboutUsBranchDetails.THemail;
        this.aboutUsTH.facebook = AboutUsBranchDetails.THfacebook;
        this.aboutUsTH.twitterHandle = AboutUsBranchDetails.THtwitterHandle;
        this.aboutUsTH.twitterLink = AboutUsBranchDetails.THtwitterLink;
        this.aboutUsTH.address = AboutUsBranchDetails.THaddress;

        this.aboutUsID = new AboutUsContact;
        this.aboutUsID.name = AboutUsBranchDetails.IDname;
        this.aboutUsID.website = AboutUsBranchDetails.IDwebsite;
        this.aboutUsID.phone = AboutUsBranchDetails.IDphone;
        this.aboutUsID.email = AboutUsBranchDetails.IDemail;
        this.aboutUsID.facebook = AboutUsBranchDetails.IDfacebook;
        this.aboutUsID.twitterHandle = AboutUsBranchDetails.IDtwitterHandle;
        this.aboutUsID.twitterLink = AboutUsBranchDetails.IDtwitterLink;
        this.aboutUsID.address = AboutUsBranchDetails.IDaddress;

        this.aboutUsVN = new AboutUsContact;
        this.aboutUsVN.name = AboutUsBranchDetails.VNname;
        this.aboutUsVN.website = AboutUsBranchDetails.VNwebsite;
        this.aboutUsVN.phone = AboutUsBranchDetails.VNphone;
        this.aboutUsVN.email = AboutUsBranchDetails.VNemail;
        this.aboutUsVN.facebook = AboutUsBranchDetails.VNfacebook;
        this.aboutUsVN.twitterHandle = AboutUsBranchDetails.VNtwitterHandle;
        this.aboutUsVN.twitterLink = AboutUsBranchDetails.VNtwitterLink;
        this.aboutUsVN.address = AboutUsBranchDetails.VNaddress;

        this.isLoading = false;
    }
}
