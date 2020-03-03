import { NgModule } from '@angular/core';
import { ProductComponent } from './product.component';
import { BaseModule } from '../../shared/modules';
import { PipesModule } from '../../shared/modules/pipes.module';
import { ShareButtonsModule } from '@ngx-share/buttons';

@NgModule( {
    imports: [
        BaseModule,
        ShareButtonsModule,
        PipesModule
    ],
    declarations: [ProductComponent],
    exports: [ProductComponent]
})

export class ProductModule { }