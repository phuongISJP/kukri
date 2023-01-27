import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import * as XLSX from "xlsx";
import { BonusMappingDetails, bonusTableColumnNames, emptyCell, ReportService } from "../../../../shared";
import { MatSelectChange } from "@angular/material";

@Component( {
    selector: "bonus-mapping",
    templateUrl: "./bonus-mapping.component.html",
    styleUrls: ["../bonus-report.component.scss"]
} )
export class BonusMappingComponent {
    mappingId: string;
    currentPageSize: number = 10;
    currentPage: number = 1;
    currentPageData: BonusMappingDetails[];
    fromItem: number = 1;
    toItem: number = 10;
    totalItems: number;
    mappingItems: BonusMappingDetails[] = [];
    isLoading: boolean = false;

    constructor(
        protected reportService: ReportService,
        protected activeRoute: ActivatedRoute
    ) {
        this.mappingId = activeRoute.snapshot.params.id;
    }

    ngOnInit() {
        this.isLoading = true;
        this.reportService.getBonusMappingDetails( this.mappingId ).subscribe( ( result: BonusMappingDetails[] ) => {
            this.mappingItems = result;
            this.setCurrentPageData( this.mappingItems );
            this.isLoading = false;
        }, error => {
            this.isLoading = false;
        });
    }

    setPage( pageNo: number ): void {
        this.currentPage = pageNo;
        this.setCurrentPageData( this.mappingItems );
    };

    setCurrentPageData( mappingItems: BonusMappingDetails[] ): void {
        let endPoint: number = this.currentPage * this.currentPageSize;
        if ( mappingItems && mappingItems.length > 0 ) {
            this.totalItems = mappingItems.length;
            this.currentPageData = mappingItems.slice( endPoint - this.currentPageSize, endPoint );
            this.fromItem = this.currentPage * this.currentPageSize - this.currentPageSize + 1;
            this.toItem = this.fromItem + this.currentPageSize - 1;
            if ( this.toItem > this.mappingItems.length ) {
                this.toItem = this.mappingItems.length;
            }
        } else {
            this.currentPageData = [];
        }
    };

    pageChanged( event: any ): void {
        event.itemsPerPage = this.currentPageSize;
        this.setPage( event.currentPage );
        this.fromItem = (event.currentPage - 1) * event.itemsPerPage + 1;
        this.toItem = this.fromItem + event.itemsPerPage - 1;
        if ( this.toItem > this.mappingItems.length ) {
            this.toItem = this.mappingItems.length;
        }
    };

    pageSizesChanged( event: MatSelectChange ) {
        this.currentPageSize = event.value;
        this.setPage( 1 );
        this.fromItem = 1;
        this.toItem = this.fromItem + event.value - 1;
        if ( this.toItem > this.mappingItems.length ) {
            this.toItem = this.mappingItems.length;
        }
    };
    downloadMapping() {
        const fileName = `Bonus_Mapping_${ this.mappingId }`;
        const data = this.getDataForExport();
        this.excelFile( data, fileName );
    }

    getDataForExport(): { [p: string]: number | string | Date }[] {
        return this.mappingItems.map( exportHeader => {
            return {
                [bonusTableColumnNames.sequenceNumber]: exportHeader.sequenceNumber || emptyCell,
                [bonusTableColumnNames.conversionId]: exportHeader.conversionId || emptyCell,
                [bonusTableColumnNames.bonusId]: exportHeader.bonusId || emptyCell,
            };
        } );
    };

    excelFile = ( data, fileName ) => {
        const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet( data );
        const wb: XLSX.WorkBook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet( wb, ws, `bonus_mapping_${ this.mappingId }` );
        XLSX.writeFile( wb, fileName + ".xlsx" );
    };
}
