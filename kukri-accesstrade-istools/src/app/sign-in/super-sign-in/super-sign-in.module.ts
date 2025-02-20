import { NgModule } from '@angular/core';
import { SuperSignInComponent } from './super-sign-in.component';
import { AuthService, BaseModule, CryptoService, JwtService } from '../../shared';

@NgModule({
    imports: [
        BaseModule,
    ],
    providers: [CryptoService, AuthService, JwtService],
    declarations: [SuperSignInComponent],
    exports: [SuperSignInComponent],
})

export class SuperSignInModule { }
