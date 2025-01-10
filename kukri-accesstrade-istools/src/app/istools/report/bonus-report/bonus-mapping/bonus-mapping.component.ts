import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import * as XLSX from 'xlsx';
import {
    BonusMappingDetails,
    bonusTableColumnNames,
    emptyCell,
    ReportService
} from '../../../../shared';

@Component( {
    selector: 'bonus-mapping',
    templateUrl: './bonus-mapping.component.html',
    styleUrls: ['../bonus-report.component.scss']
} )
export class BonusMappingComponent implements OnInit {
    mappingId: string;
    currentPageSize = 10;
    currentPage = 1;
    currentPageData: BonusMappingDetails[] = [];
    mappingItems: BonusMappingDetails[] = [];
    itemGroups: BonusMappingDetails[][] = [];
    totalItems = 0;
    totalPages = 0;
    isLoading = false;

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
            this.totalItems = this.mappingItems.length;
            this.splitArrayIntoPages();
            this.isLoading = false;
        }, error => {
            this.isLoading = false;
        });
    }

    setPage( pageNo: number ): void {
        this.currentPage = pageNo;
    }

    splitArrayIntoPages() {
        this.itemGroups = [];
        if ( this.mappingItems && this.mappingItems.length > 0 ) {
            this.mappingItems.forEach( ( item, index ) => {
                const pageIndex = Math.floor( index / this.currentPageSize );
                if ( !this.itemGroups[pageIndex] ) {
                    this.itemGroups[pageIndex] = [];
                }
                this.itemGroups[pageIndex].push( item );
            } );
            this.currentPageData = this.itemGroups[0];
            this.totalPages = this.itemGroups.length;
        }
    }

    pageChanged( event: any ): void {
        this.setPage( event );
        this.currentPageData = this.itemGroups[event - 1];
    }

    pageSizesChanged( event: any ) {
        this.currentPageSize = event;
        this.setPage( 1 );
        this.splitArrayIntoPages();
    }

    downloadMapping() {
        const fileName = `Bonus_Mapping_${this.mappingId}`;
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
    }

    excelFile = ( data, fileName ) => {
        const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet( data );
        const wb: XLSX.WorkBook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet( wb, ws, `bonus_mapping_${ this.mappingId }` );
        XLSX.writeFile( wb, fileName + '.xlsx' );
    }
}
