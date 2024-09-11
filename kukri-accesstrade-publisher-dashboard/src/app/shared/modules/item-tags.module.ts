import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TranslateModule } from '@ngx-translate/core';

import { ItemTagsComponent } from '../components';
import { DirectivesModule } from './directives.module';

@NgModule({
    imports: [CommonModule, TranslateModule, DirectivesModule],
  declarations: [ ItemTagsComponent ],
  exports: [ ItemTagsComponent ]
})
export class ItemTagsModule {
}
