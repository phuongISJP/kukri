import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { UserRedirectionComponent } from './user-redirection.component';

@NgModule( {
    imports: [
        ClipModule
    ],
    declarations: [UserRedirectionComponent],
    exports: [UserRedirectionComponent]
})

export class UserRedirectionModule { }