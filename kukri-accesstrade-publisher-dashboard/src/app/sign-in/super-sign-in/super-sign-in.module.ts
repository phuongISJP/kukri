import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SuperSignInComponent } from './super-sign-in.component';
import { CryptoService, AuthService, JwtService } from '../../shared/services';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
    ],
    providers: [CryptoService, AuthService, JwtService],
    declarations: [SuperSignInComponent],
    exports: [SuperSignInComponent],
})

export class SuperSignInModule { }