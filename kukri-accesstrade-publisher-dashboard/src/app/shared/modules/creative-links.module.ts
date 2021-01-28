import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common'
import { TranslateModule } from "@ngx-translate/core";;
import { CreativeLinksComponent } from "../components/creative-links/creative-links.component";
import { AlertModule } from './alert.module';
import { ClipModule } from 'ng2-clip';
import { LoaderModule } from './loader.module';

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        AlertModule,
        ClipModule,
        LoaderModule
    ],
    declarations: [ CreativeLinksComponent ],
    exports: [ CreativeLinksComponent ]
} )
export class CreativeLinksModule {
}