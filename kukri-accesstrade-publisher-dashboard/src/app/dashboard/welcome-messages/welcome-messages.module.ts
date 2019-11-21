import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';

import { BaseModule } from '../../shared/modules';
import { WelcomeMessagesComponent } from './welcome-messages.component';
import { JoinUsModule } from './join-us/join-us.module';
import { ExploreWithUsModule} from './explore-with-us/explore-with-us.module'

@NgModule({
    imports: [
        BaseModule,
        FormsModule,
        CustomFormsModule,
        JoinUsModule,
        ExploreWithUsModule
    ],
    providers: [],
    declarations: [WelcomeMessagesComponent],
    exports: [WelcomeMessagesComponent]
})

export class WelcomeMessagesModule { }