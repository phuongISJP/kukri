import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { DirectivesModule } from './directives.module';
import { ItemTagsComponent } from '../components/item-tags/item-tags.component';

@NgModule({
    imports: [CommonModule, TranslateModule, DirectivesModule],
    declarations: [ ItemTagsComponent ],
    exports: [ ItemTagsComponent ]
})
export class ItemTagsModule {
}
