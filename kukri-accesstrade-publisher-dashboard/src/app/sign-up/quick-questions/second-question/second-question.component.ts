import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomValidators } from 'ng2-validation';

import {
    siteTypes,
    hasSiteTypeChildren
} from '../../../shared/constants';
import { ItemGroup } from '../../../shared/models';

@Component( {
    templateUrl: 'second-question.component.html'
} )

export class SecondQuestionComponent {

    siteTypeGroups: ItemGroup[] = siteTypes;
    hasSiteTypeChildren: boolean = hasSiteTypeChildren;
    selectedType: ItemGroup = siteTypes[0];

    constructor( private route: ActivatedRoute,
            private router: Router) { }

    nextQuestion() {
        this.router.navigate( [ '/sign-up/quick-questions/third-question' ] );
    }

    onTypeChanged(selectedType: ItemGroup) {
        this.selectedType = selectedType;
    }
}