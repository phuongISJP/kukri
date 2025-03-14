import { NgModule } from '@angular/core';
import { CreativeLinksPopupComponent } from '../components/creative-links-popup';
import { CreativeLinksModule } from './creative-links.module';
import { MatDialogModule } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
    imports: [
        CreativeLinksModule,
        MatDialogModule,
        TranslateModule.forRoot(),
    ],
    declarations: [CreativeLinksPopupComponent],
    exports: [CreativeLinksPopupComponent]
})
export class CreativeLinksPopupModule {
}
