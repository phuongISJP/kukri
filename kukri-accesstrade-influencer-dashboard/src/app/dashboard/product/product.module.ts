import { NgModule } from '@angular/core';
import { ProductComponent } from './product.component';
import { DetailModule } from './detail/detail.module';
import { BaseModule } from '../../shared/modules';
import { ProductHeaderComponent } from '../../shared/components/product/header/header.component';
import { ProductFooterComponent } from '../../shared/components/product/footer/footer.component';

@NgModule( {
    imports: [
        BaseModule,
        DetailModule
    ],
    declarations: [ProductComponent,ProductHeaderComponent,ProductFooterComponent],
    exports: [ProductComponent]
})

export class ProductModule { }