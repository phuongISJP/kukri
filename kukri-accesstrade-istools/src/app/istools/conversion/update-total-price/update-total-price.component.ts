import { HttpEvent, HttpEventType } from "@angular/common/http";
import { Component, ElementRef, ViewChild } from "@angular/core";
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
  updateTotalPriceMessages,
  HttpCancelService,
  DateRangePickerService,
  Permissions,
  conversionPermissions,
  SharedFunctions
} from '../../../shared';
import { BaseUpdateComponent } from "../base-update.component";
@Component({
  selector: "app-update-total-price",
  templateUrl: "./update-total-price.component.html",
  styleUrls: ["./update-total-price.component.scss"],
})

export class UpdateTotalPriceComponent extends BaseUpdateComponent {
  file: File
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
    private toaster: ToastrService,
    private httpCancelService: HttpCancelService,
    protected dateRangePickerService: DateRangePickerService,
    public sharedFn: SharedFunctions
  ) {
    super(
      campaignService,
      countryService,
      momentService,
      monthlyClosureService,
      permissionService,
      localizationService,
      staffAccountService,
      dateRangePickerService
    );
  }
  @ViewChild('fileInput', { static: false })
  myFileInput: ElementRef;

  cancelPendingRequests() {
    this.httpCancelService.cancelPendingRequests();
  }

  clearFile() {
    this.myFileInput.nativeElement.value = '';
    this.file = null;
    this.uploading = false;
    this.progress = -1;
    this.cancelPendingRequests()
  }

  showError(msg: string) {
    this.toaster.show(msg, "", {
      timeOut: 3000,
      positionClass: "toast-top-center",
      toastClass: 'global-toast-error',
    });
  }

  showSuccess(msg: string) {
    this.toaster.show(msg, "", {
      timeOut: 3000,
      positionClass: "toast-top-center",
      toastClass: 'global-toast-success',
    });
  }

  getFileInfo(event: any) {
    if (event) {
      this.file = event[0]
      if (this.file.type !== "text/csv") {
        this.showError("Please choose csv file format");
        this.clearFile();
      } else {
        this.progress = -1;
        this.fileName = this.file.name;
        this.fileSize = this.file.size;
      }
    }
  }

  upload(): void {
    this.conditions.uploadedFile = this.file;
    this.conversionService.updateTotalPrice(this.conditions).subscribe(
      (event: HttpEvent<any>) => {
        switch (event.type) {
          case HttpEventType.UploadProgress:
            this.progress = Math.round((event.loaded / event.total) * 100);
            this.uploading = !!(this.progress > 0 && this.progress < 100);
            break;
          case HttpEventType.Response:
            setTimeout(() => {
              this.progress = 0;
              this.clearFile();
              this.showSuccess(updateTotalPriceMessages.updateTotalPriceSuccessMessage);
            }, 1000);
        }
      },
      error => {
        this.clearFile();
        switch (error.status) {
          case 400:
            this.showError(error.error.errorMessage);
            break;
          default:
            this.showError(updateTotalPriceMessages.updateTotalPriceFailMessage);
            break;
        }
      }
    );
  }

  ngOnInit() {
    this.hasAccess(Permissions.totalPriceUpdateCsv, conversionPermissions.noPermissions);
  }

}
