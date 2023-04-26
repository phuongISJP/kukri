import { NgModule } from '@angular/core';
import { AdvanceCustomCreativeModule, BaseModule } from 'src/app/shared/modules';
import { CustomCreativeComponent } from './custom-creative.component';

@NgModule({
    imports: [
        BaseModule,
        // AdvanceCustomCreativeModule,
    ],
    declarations: [CustomCreativeComponent],
    exports: [CustomCreativeComponent],
    entryComponents: [CustomCreativeComponent]
})

export class CustomCreativeModule { }