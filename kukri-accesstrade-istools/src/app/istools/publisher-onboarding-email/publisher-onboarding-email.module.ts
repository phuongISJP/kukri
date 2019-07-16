import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DetailsModule } from './details/details.module';
import { EditModule } from './edit/edit.module';

import { PublisherOnboardingEmailComponent } from './publisher-onboarding-email.component';

@NgModule( {
    providers: [],
    imports: [
        RouterModule,
        CommonModule,
        DetailsModule,
        EditModule,
    ],
    declarations: [PublisherOnboardingEmailComponent],
    exports: [PublisherOnboardingEmailComponent]
})

export class PublisherOnboardingEmailModule { }