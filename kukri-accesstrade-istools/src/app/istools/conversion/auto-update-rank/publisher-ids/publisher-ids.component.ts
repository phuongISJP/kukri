import {ChangeDetectorRef, Component} from "@angular/core";
import {
    EXCLUDE_PUBLISHER_IDS,
    EXCLUDE_PUBLISHER_IDS_PATH,
    LocalizationService,
    TARGET_PUBLISHER_IDS,
    TARGET_PUBLISHER_IDS_PATH,
} from "../../../../shared";
import {ActivatedRoute, Router} from "@angular/router";
import {Observable} from "rxjs";

class PublisherIdsCondition {
    constructor(
        public fromItem: number,
        public toItem: number,
        public pageSize: number = 50,
    ) {
    }
}

@Component({
    selector: "app-target-publisher-ids",
    templateUrl: "./publisher-ids.component.html",
    styleUrls: ["./publisher-ids.component.scss"],
})
export class PublisherIdsComponent {
    value = '';
    siteIds: any;
    chunkSize = 5;
    idsData = [];
    mockIds = [];
    currentPageData: any[] = [];
    fromItem: number;
    toItem: number;
    pageSize: number;
    currentPath: string
    conditions: PublisherIdsCondition
    totalItems: any;
    publisherIdsText: string;

    constructor(
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private localizationService: LocalizationService,
        private cdr: ChangeDetectorRef
    ) {

    }

    ngOnInit(): void {
        this.conditions = new PublisherIdsCondition(1, 50)
        this.pageSize = this.conditions.pageSize;
        this.currentPath = this.router.url;
        if (this.currentPath.includes(TARGET_PUBLISHER_IDS_PATH)) {
            this.publisherIdsText = this.localizationService.localize(TARGET_PUBLISHER_IDS)
            this.mockIds = this.createMockIds(500)
            this.totalItems = this.mockIds.length
            if (this.totalItems < this.pageSize) {
                this.pageSize = this.totalItems
            }
            if (this.conditions.toItem > this.totalItems) {
                this.conditions.toItem = this.totalItems
            }
            this.currentPageData = this.mockIds.slice(0, this.pageSize)
            this.chunkData(this.mockIds.slice(0, this.pageSize)).subscribe((data) => {
                this.idsData.push(data);
            })
            this.cdr.detectChanges()
        }
        if (this.currentPath.includes(EXCLUDE_PUBLISHER_IDS_PATH)) {
            this.publisherIdsText = this.localizationService.localize(EXCLUDE_PUBLISHER_IDS)
            this.mockIds = this.createMockIds(20)
            this.totalItems = this.mockIds.length
            if (this.totalItems < this.pageSize) {
                this.pageSize = this.totalItems
            }
            if (this.conditions.toItem > this.totalItems) {
                this.conditions.toItem = this.totalItems
            }
            this.currentPageData = this.mockIds.slice(0, this.pageSize)
            this.chunkData(this.mockIds.slice(0, this.pageSize)).subscribe((data) => {
                this.idsData.push(data)
            })
            this.cdr.detectChanges()
        }
    }

    pageChanged($event: any) {
        this.fromItem = ($event.currentPage - 1) * this.pageSize + 1;
        this.idsData = []
        this.toItem = this.fromItem + this.pageSize - 1;
        this.conditions.fromItem = this.fromItem
        this.conditions.toItem = this.toItem
        if (this.toItem > this.totalItems) {
            this.toItem = this.totalItems
            this.conditions.toItem = this.toItem
        }
        this.currentPageData = this.mockIds.slice(this.fromItem, this.toItem + 1)
        this.chunkData(this.currentPageData).subscribe((data) => {
            this.idsData.push(data)
        })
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

    createMockIds(maxItems: number) {
        let ids = []
        for (let i = 0; i < maxItems; i++) {
            let r = Math.floor(Math.random() * 10000)
            ids.push(r)
        }
        return ids
    }
}