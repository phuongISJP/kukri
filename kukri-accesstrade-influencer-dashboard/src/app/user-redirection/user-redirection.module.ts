import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule } from '../shared/modules';
import { UserRedirectionComponent } from './user-redirection.component';

@NgModule( {
    imports: [
        BaseModule,
        ClipModule
    ],
    declarations: [UserRedirectionComponent],
    exports: [UserRedirectionComponent]
})

export class UserRedirectionModule { }