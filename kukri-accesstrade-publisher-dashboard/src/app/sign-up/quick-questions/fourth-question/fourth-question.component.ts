import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomValidators } from 'ng2-validation';

import {
    leadGenerations,
    hasLeadGenerationChildren
} from '../../../shared/constants';
import { ItemGroup } from '../../../shared/models';

@Component( {
    templateUrl: 'fourth-question.component.html'
} )

export class FourthQuestionComponent {

    leadGenerationGroups: ItemGroup[] = leadGenerations;
    hasLeadGenerationChildren: boolean = hasLeadGenerationChildren;
    selectedLeadGeneration: ItemGroup = leadGenerations[0];

    constructor( private route: ActivatedRoute,
            private router: Router) { }

    finish() {
        this.router.navigate( [ '/dashboard' ] );
    }

    onLeadGenerationChanged(selectedLeadGeneration: ItemGroup) {
        this.selectedLeadGeneration = selectedLeadGeneration;
    }
}