import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomValidators } from 'ng2-validation';

@Component( {
    templateUrl: 'first-question.component.html'
} )

export class FirstQuestionComponent {

    lastName: string = '';
    firstName: string = '';
    phoneNumber: string = '';

    constructor( private route: ActivatedRoute,
            private router: Router) { }

    nextQuestion() {
        this.router.navigate( [ '/sign-up/quick-questions/second-question' ] );
    }
}