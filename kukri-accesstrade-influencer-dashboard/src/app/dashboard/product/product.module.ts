import { NgModule } from '@angular/core';
import { ProductComponent } from './product.component';
import { BaseModule} from '../../shared/modules';
import { ShareButtonsModule } from '@ngx-share/buttons';
import { ClipModule } from "ng2-clip";

@NgModule( {
    imports: [
        BaseModule,
        ClipModule,
        ShareButtonsModule
    ],
    declarations: [ProductComponent],
    exports: [ProductComponent]
})

export class ProductModule { }