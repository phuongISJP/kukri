import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomValidators } from 'ng2-validation';

import {
    traffics,
    hasTrafficChildren
} from '../../../shared/constants';
import { ItemGroup } from '../../../shared/models';

@Component( {
    templateUrl: 'third-question.component.html'
} )

export class ThirdQuestionComponent {

    trafficGroups: ItemGroup[] = traffics;
    hasTrafficChildren: boolean = hasTrafficChildren;
    selectedTraffic: ItemGroup = traffics[0];

    constructor( private route: ActivatedRoute,
            private router: Router) { }

    nextQuestion() {
        this.router.navigate( [ '/sign-up/quick-questions/fourth-question' ] );
    }

    onTrafficChanged(selectedTraffic: ItemGroup) {
        this.selectedTraffic = selectedTraffic;
    }
}