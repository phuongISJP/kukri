import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CustomValidators } from 'ng2-validation';

import {
    siteTypes,
    hasSiteTypeChildren
} from '../../../shared/constants';
import { ItemGroup } from '../../../shared/models';
import { BaseQuickQuestionsComponent } from "../base-quick-questions.component";
import { PublisherAccountService, SiteService } from "../../../shared/services";

@Component( {
    templateUrl: 'second-question.component.html'
} )

export class SecondQuestionComponent extends BaseQuickQuestionsComponent {

    siteTypeGroups: ItemGroup[] = siteTypes;
    hasSiteTypeChildren: boolean = hasSiteTypeChildren;

    constructor( protected publisherAccountService: PublisherAccountService, 
            protected router: Router, protected siteService: SiteService ) {
        super( publisherAccountService, router, siteService );
    }

    ngOnInit() {
        this.getSiteDetails();
    }

    nextQuestion() {
        this.site.type = this.selectedType.name;
        this.updateSite( '/dashboard/quick-questions/third-question' );
    }

    onTypeChanged(selectedType: ItemGroup) {
        this.selectedType = selectedType;
    }
}