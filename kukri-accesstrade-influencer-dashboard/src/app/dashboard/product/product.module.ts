import { NgModule } from '@angular/core';
import { ProductComponent } from './product.component';
import { BaseModule } from '../../shared/modules';
import { ShareButtonsModule } from '@ngx-share/buttons';

@NgModule( {
    imports: [
        BaseModule,
        ShareButtonsModule
    ],
    declarations: [ProductComponent],
    exports: [ProductComponent]
})

export class ProductModule { }