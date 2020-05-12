import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';
import { ClipModule } from 'ng2-clip';
import { InvitationUrlComponent } from './invitation-url.component';

@NgModule( {
    imports: [
        BaseModule,
        ClipModule
    ],
    declarations: [InvitationUrlComponent],
    exports: [InvitationUrlComponent]
} )

export class InvitationUrlModule { }