import { take } from 'rxjs/operators';
import { ConversionService } from './../../../shared/services/conversion/conversion.service';
import { Component } from "@angular/core";
@Component( {
  selector: "auto-update-rank-setting",
  templateUrl: "./auto-update-rank-setting.component.html",
  styleUrls: [ "./auto-update-rank-setting.component.scss" ],
} )

export class AutoUpdateRankSettingComponent {
  constructor(
    private conversionService: ConversionService
  ) {
  }

  calculate() {
    this.conversionService.updateRankSetting().pipe( take( 1 ) ).subscribe(
      response => {
        // do nothing.
      }
    );
  }
}
