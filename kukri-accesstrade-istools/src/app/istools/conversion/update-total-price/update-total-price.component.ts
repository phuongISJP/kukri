import {
  HttpErrorResponse,
  HttpEvent,
  HttpEventType,
} from "@angular/common/http";
import { Component } from "@angular/core";
import { ToastrService } from "ngx-toastr";

import {
  CampaignService,
  ConversionService,
  CountryService,
  LocalizationService,
  MomentService,
  MonthlyClosureService,
  PermissionService,
  StaffAccountService,
} from "../../../shared";
import { BaseUpdateComponent } from "../base-update.component";
import { UpdateTotalPriceConditions } from "../../../shared/models/conversion/update-total-price.model";
import { Observable } from "rxjs";

@Component({
  selector: "app-update-total-price",
  templateUrl: "./update-total-price.component.html",
  styleUrls: ["./update-total-price.component.scss"],
})
export class UpdateTotalPriceComponent extends BaseUpdateComponent {
  file: File;
  progress: number;
  fileName: string;
  fileSize: number;
  uploading: boolean = false;
  constructor(
    protected campaignService: CampaignService,
    protected countryService: CountryService,
    protected momentService: MomentService,
    protected monthlyClosureService: MonthlyClosureService,
    protected permissionService: PermissionService,
    protected staffAccountService: StaffAccountService,
    private conversionService: ConversionService,
    protected localizationService: LocalizationService,
    private toaster: ToastrService
  ) {
    super(
      campaignService,
      countryService,
      momentService,
      monthlyClosureService,
      permissionService,
      localizationService,
      staffAccountService
    );
  }
  clearFile() {
    this.file = null;
  }
  showError(msg: string) {
    this.toaster.error(msg, "", {
      timeOut: 3000,
      positionClass: "toast-top-center",
    });
  }
  showSuccess(msg: string) {
    this.toaster.success(msg, "", {
      timeOut: 3000,
      positionClass: "toast-top-center",
    });
  }

  getFileInfo(event: any, type: string) {
    this.file = type === "drop" ? event[0] : event.target.files[0];
    if (this.file.type !== "text/csv") {
      this.showError("Please choose csv file format");
      this.clearFile();
    } else {
      this.file = type === "drop" ? event[0] : event.target.files[0];
      this.progress = -1;
      this.fileName = this.file.name;
      this.fileSize = this.file.size;
    }
  }

  upload(): void {
    this.conditions.uploadedFile = this.file;
    this.conversionService.updateTotalPrice(this.conditions).subscribe(
      (event: HttpEvent<any>) => {
        switch (event.type) {
          case HttpEventType.UploadProgress:
            this.progress = Math.round((event.loaded / event.total) * 100);
            this.progress > 0 && this.progress < 100
              ? (this.uploading = true)
              : (this.uploading = false);
            break;
          case HttpEventType.Response:
            setTimeout(() => {
              this.progress = 0;
              this.clearFile();
              this.showSuccess("File uploaded successfully!");
            }, 1000);
        }
      },
      (error: HttpErrorResponse) => {
        this.clearFile();
        switch (error.status) {
          case 400:
            this.showError(error.message);
            break;
          default:
            this.showError("Update failed: Nothing has been updated");
            break;
        }
      }
    );
  }

  ngOnInit() { }


}
