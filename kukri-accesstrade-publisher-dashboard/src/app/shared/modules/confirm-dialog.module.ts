import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TranslateModule } from '@ngx-translate/core';

import { ConfirmDialogComponent } from '../components';
import { PipesModule } from './pipes.module';

@NgModule({
  declarations: [ ConfirmDialogComponent ],
  imports: [
    CommonModule,
    TranslateModule.forRoot(),
    PipesModule,
  ],
  exports: [ ConfirmDialogComponent ],
  entryComponents: [ ConfirmDialogComponent ],
})
export class ConfirmDialogDialogModule {
}
