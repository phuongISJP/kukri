import {NgModule} from "@angular/core";
import {BonusSettingComponent} from "./bonus-setting.component";
import {TranslateModule} from "@ngx-translate/core";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatInputModule} from "@angular/material/input";
import {
    DateRangePickerModule, LoaderModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule,
    PaginationModule
} from "../../../shared";
import {MatRadioModule} from "@angular/material/radio";
import {CommonModule} from "@angular/common";
import {MatButtonModule} from "@angular/material/button";
import {MatCheckboxModule} from "@angular/material/checkbox";
import {CreateBonusSettingComponent} from "./create/create-bonus-setting.component";
import {BonusDetailsComponent} from "./bonus-details/bonus-details.component";
import {AddBonusSettingDetailsComponent} from "./add-bonus-setting-details/add-bonus-setting-details.component";
import {MatDialogModule} from "@angular/material/dialog";
import {MatIconModule} from "@angular/material/icon";
import {AmountSettingComponent} from "./amount-setting/amount-setting.component";
import {NgxLoadingModule} from "ngx-loading";

@NgModule({
    imports: [
        TranslateModule,
        ReactiveFormsModule,
        FormsModule,
        MatInputModule,
        DateRangePickerModule,
        MultilineNumberValidatorModule,
        MatRadioModule,
        CommonModule,
        MultiSelectorModule,
        MatButtonModule,
        MatCheckboxModule,
        PaginationModule,
        MatDialogModule,
        MatIconModule,
        LoaderModule,
        NgxLoadingModule,
    ],
    providers: [],
    entryComponents: [BonusDetailsComponent, AddBonusSettingDetailsComponent, CreateBonusSettingComponent],
    declarations: [BonusSettingComponent, CreateBonusSettingComponent, BonusDetailsComponent, AddBonusSettingDetailsComponent, AmountSettingComponent],
    exports: [BonusSettingComponent],
})
export class BonusSettingModule {
}
