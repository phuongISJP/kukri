import { NgModule } from '@angular/core';
import { PasswordBlockComponent } from './password-block.component';
import { TranslateModule } from '@ngx-translate/core';
import { DirectivesModule } from '../../../../shared/modules/directives.module';
import { CommonModule } from '@angular/common';

@NgModule( {
    imports: [
        TranslateModule.forRoot(),
        DirectivesModule,
        CommonModule
    ],
    declarations: [PasswordBlockComponent],
    exports: [PasswordBlockComponent]
} )
export class PasswordBlockModule { }
