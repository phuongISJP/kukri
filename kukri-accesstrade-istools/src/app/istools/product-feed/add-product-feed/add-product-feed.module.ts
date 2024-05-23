import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { BaseModule, CreativeService } from '../../../shared';
import { AddProductFeedComponent } from './add-product-feed.component';

@NgModule( {
    imports: [ BaseModule, FormsModule ],
    declarations: [ AddProductFeedComponent ],
    providers: [ CreativeService ],
    exports: [ AddProductFeedComponent, RouterModule ],
})
export class AddProductFeedModule { }
