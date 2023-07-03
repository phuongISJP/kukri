import {ChangeDetectorRef, Component} from '@angular/core';
import {
    AutoUpdateConversionRankSettingDetails,
    AutoUpdateRankService,
    CampaignService,
    CountryService,
    DateRangePickerService,
    EXCLUDE_PUBLISHER_IDS,
    EXCLUDE_PUBLISHER_IDS_PATH,
    LocalizationService,
    MomentService,
    MonthlyClosureService,
    PermissionService,
    StaffAccountService,
    TARGET_PUBLISHER_IDS,
    TARGET_PUBLISHER_IDS_PATH,
} from '../../../../shared';
import {ActivatedRoute, Router} from '@angular/router';
import {Observable} from 'rxjs';
import {HttpErrorResponse} from '@angular/common/http';
import {BaseUpdateComponent} from '../../base-update.component';

class PublisherIdsCondition {
    constructor(
        public fromItem: number,
        public toItem: number,
        public pageSize: number = 50,
    ) {
    }
}

@Component({
    selector: 'app-target-publisher-ids',
    templateUrl: './publisher-ids.component.html',
    styleUrls: ['./publisher-ids.component.scss'],
})
export class PublisherIdsComponent extends BaseUpdateComponent {
    value = '';
    siteIds: any;
    chunkSize = 5;
    idsData = [];
    itemIds = [];
    currentPageData: any[] = [];
    fromItem: number;
    toItem: number;
    pageSize: number;
    currentPath: string;
    conditions: PublisherIdsCondition;
    totalItems: any;
    publisherIdsText: string;
    rankSettingDetail: AutoUpdateConversionRankSettingDetails;

    constructor(
        protected campaignService: CampaignService,
        protected countryService: CountryService,
        protected monthlyClosureService: MonthlyClosureService,
        protected momentService: MomentService,
        protected permissionService: PermissionService,
        protected staffAccountService: StaffAccountService,
        protected dateRangePickerService: DateRangePickerService,
        protected localizationService: LocalizationService,
        protected autoUpdateRankService: AutoUpdateRankService,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private cdr: ChangeDetectorRef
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

    ngOnInit(): void {
        this.conditions = new PublisherIdsCondition(1, 50);
        this.pageSize = this.conditions.pageSize;
        this.currentPath = this.router.url;
        this.getRankSettingDetail();
    }
    init() {
        if (this.currentPath.includes(TARGET_PUBLISHER_IDS_PATH) && this.rankSettingDetail.targetPublisherIds) {
            this.publisherIdsText = this.localizationService.localize(TARGET_PUBLISHER_IDS);
            this.itemIds = this.rankSettingDetail.targetPublisherIds;
            this.totalItems = this.itemIds.length;
            if (this.totalItems < this.pageSize) {
                this.pageSize = this.totalItems;
            }
            if (this.conditions.toItem > this.totalItems) {
                this.conditions.toItem = this.totalItems;
            }
            this.currentPageData = this.itemIds.slice(0, this.pageSize);
            this.chunkData(this.itemIds.slice(0, this.pageSize)).subscribe((data) => {
                this.idsData.push(data);
            });
            this.cdr.detectChanges();
        }
        if (this.currentPath.includes(EXCLUDE_PUBLISHER_IDS_PATH) && this.rankSettingDetail.excludePublisherIds) {
            this.publisherIdsText = this.localizationService.localize(EXCLUDE_PUBLISHER_IDS);
            this.itemIds = this.rankSettingDetail.excludePublisherIds;
            this.totalItems = this.itemIds.length;
            if (this.totalItems < this.pageSize) {
                this.pageSize = this.totalItems;
            }
            if (this.conditions.toItem > this.totalItems) {
                this.conditions.toItem = this.totalItems;
            }
            console.log(JSON.stringify(this.itemIds))
            this.currentPageData = this.itemIds.slice(0, this.pageSize);
            this.chunkData(this.itemIds.slice(0, this.pageSize)).subscribe((data) => {
                this.idsData.push(data);
            });
            this.cdr.detectChanges();
        }
    }

    pageChanged($event: any) {
        this.fromItem = ($event.currentPage - 1) * this.pageSize + 1;
        this.idsData = [];
        this.toItem = this.fromItem + this.pageSize - 1;
        this.conditions.fromItem = this.fromItem;
        this.conditions.toItem = this.toItem;
        if (this.toItem > this.totalItems) {
            this.toItem = this.totalItems;
            this.conditions.toItem = this.toItem;
        }
        this.currentPageData = this.itemIds.slice(this.fromItem - 1, this.toItem);
        this.chunkData(this.currentPageData).subscribe((data) => {
            this.idsData.push(data);
        });
    }

    chunkData(data: any): Observable<any[]> {
        return new Observable<any[]>(observer => {
            for (let i = 0; i < data.length; i += this.chunkSize) {
                const chunk = data.slice(i, i + this.chunkSize);
                observer.next(chunk);
            }
            observer.complete();
        });
    }
    getRankSettingDetail() {
        this.isLoading = true;
        console.log(this.activatedRoute.snapshot.params);
        const id = this.activatedRoute.snapshot.params.campaignId;
        this.autoUpdateRankService.getConversionRankSettingDetails(id).subscribe(
            (responseData: AutoUpdateConversionRankSettingDetails) => {
                this.rankSettingDetail = {...responseData};
                this.init();
                this.isLoading = false;
            },
            (error: HttpErrorResponse) => {
                this.isLoading = false;
            }
        );
    }

   get emptyDataMessage() {
        return !this.isLoading ? 'Publisher id does not exist' : '';
    }
}
