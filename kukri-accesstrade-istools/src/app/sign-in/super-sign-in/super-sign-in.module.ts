import { NgModule } from '@angular/core';
import { SuperSignInComponent } from './super-sign-in.component';
import { CryptoService, AuthService, JwtService } from '../../shared/services';
import { BaseModule } from '../../shared/modules';

@NgModule({
    imports: [
        BaseModule,
    ],
    providers: [CryptoService, AuthService, JwtService],
    declarations: [SuperSignInComponent],
    exports: [SuperSignInComponent],
})

export class SuperSignInModule { }