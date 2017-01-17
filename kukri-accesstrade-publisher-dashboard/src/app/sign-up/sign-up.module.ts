import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { SignUpComponent } from './sign-up.component';


@NgModule({
    imports: [
        CommonModule,
        RouterModule
    ],
    declarations: [SignUpComponent],
    exports: [SignUpComponent]
})

export class SignUpModule { }