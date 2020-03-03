import { NgModule } from '@angular/core';
import { ProductComponent } from './product.component';
import { BaseModule, PipesModule} from '../../shared/modules';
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