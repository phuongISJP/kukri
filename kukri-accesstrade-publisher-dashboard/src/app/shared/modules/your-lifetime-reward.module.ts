import { NgModule } from '@angular/core';
import { YourLifetimeRewardComponent } from '../components';
import { DirectivesModule } from './directives.module';
import { PipesModule } from './pipes.module';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@NgModule({
    declarations: [YourLifetimeRewardComponent],
    imports: [
        DirectivesModule,
        PipesModule,
        TranslateModule.forRoot(),
        CommonModule
    ],
    exports: [YourLifetimeRewardComponent]
})
export class YourLifetimeRewardModule { }
