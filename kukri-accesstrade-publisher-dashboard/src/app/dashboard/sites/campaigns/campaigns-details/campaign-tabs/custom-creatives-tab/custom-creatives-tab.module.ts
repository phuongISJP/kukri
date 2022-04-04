import { NgModule } from '@angular/core';
import { ClipModule } from 'ng2-clip';
import { BaseModule, CustomCreativeLinksModule, PipesModule, SingleSelectorModule } from '../../../../../../shared/modules';
import { MatTabsModule } from '@angular/material/tabs';
import { CustomCreativesTabComponent } from './custom-creatives-tab.component';
import { FormsModule } from '@angular/forms';
import { CustomFormsModule } from 'ng2-validation';
import { MatPaginatorModule, MatStepperModule, MatTableModule } from '@angular/material';

@NgModule( {
    imports: [
        BaseModule,
        PipesModule,
        ClipModule,
        CustomCreativeLinksModule,
        CustomFormsModule,
        FormsModule,
        SingleSelectorModule,
        MatTabsModule,
        MatTableModule,
        MatPaginatorModule,
        MatStepperModule
    ],
    declarations: [CustomCreativesTabComponent],
    exports: [CustomCreativesTabComponent]
})

export class CustomCreativesTabModule { }