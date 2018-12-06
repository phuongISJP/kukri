import { NgModule } from '@angular/core';
import { SuperSignInModule } from './super-sign-in/super-sign-in.module';
import { SignInComponent } from './sign-in.component';

@NgModule({
    imports: [
              SuperSignInModule
          ],
          declarations: [SignInComponent],
          exports: [SignInComponent]
      })

export class SignInModule {

}