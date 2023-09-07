import {NgModule} from "@angular/core";
import {SearchModalComponent} from "../components/search-modal/search-modal.component";
import {DirectivesModule} from "./directives.module";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {TranslateModule} from "@ngx-translate/core";

@NgModule({
    declarations: [SearchModalComponent],
    imports: [
        DirectivesModule,
        FormsModule,
        ReactiveFormsModule,
        TranslateModule,
    ],
    exports: [SearchModalComponent],
})
export class SearchModalModule {}