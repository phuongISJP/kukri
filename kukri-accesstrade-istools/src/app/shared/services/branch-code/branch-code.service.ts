import { Injectable } from "@angular/core";
import { forkJoin, Observable, of } from "rxjs";
import { catchError, map } from "rxjs/operators";
import { FieldMappingService } from "../field-mapping/field-mapping.service";
import { CampaignConversionBranchCodeMapping } from "../../models/integration/appsflyer/branch-code-mapping";
import { ConversionReportItem } from "../../models/reports/conversion-report/conversion-report-item.model";

interface BranchCodeMappingFetchResult {
    campaignId: number;
    mapping: CampaignConversionBranchCodeMapping;
    failed: boolean;
}

@Injectable()
export class BranchCodeService {

    private branchCodeMappingByCampaignId: { [campaignId: number]: CampaignConversionBranchCodeMapping } = {};

    constructor( private fieldMappingService: FieldMappingService ) {
    }

    resetCache(): void {
        this.branchCodeMappingByCampaignId = {};
    }

    applyBranchCodes( items: ConversionReportItem[] ): Observable<boolean> {
        const campaignIds = this.getCampaignIdsFrom( items )
            .filter( campaignId => this.branchCodeMappingByCampaignId[campaignId] === undefined );
        if ( campaignIds.length == 0 ) {
            this.setBranchCodes( items );
            return of( this.hasBranchCodeInReportItems( items ) );
        }
        return forkJoin( campaignIds.map( campaignId =>
            this.fieldMappingService.getBranchCodeMapping( campaignId ).pipe(
                map( ( mapping: CampaignConversionBranchCodeMapping ): BranchCodeMappingFetchResult =>
                    ( { campaignId, mapping, failed: false } ) ),
                catchError( (): Observable<BranchCodeMappingFetchResult> =>
                    of( { campaignId, mapping: null, failed: true } ) )
            ) ) ).pipe(
            map( ( results: BranchCodeMappingFetchResult[] ) => {
                results.forEach( result => {
                    if ( !result.failed ) {
                        this.branchCodeMappingByCampaignId[result.campaignId] = result.mapping;
                    }
                });
                this.setBranchCodes( items );
                return this.hasBranchCodeInReportItems( items );
            } )
        );
    }

    private getCampaignIdsFrom( items: ConversionReportItem[] ): number[] {
        if ( !items ) {
            return [];
        }
        return Array.from( new Set( items
            .filter( item => item.campaignId != null )
            .map( item => item.campaignId ) ) );
    }

    private setBranchCodes( items: ConversionReportItem[] ): void {
        if ( !items ) {
            return;
        }
        items.forEach( item => {
            item.branchCode = this.extractBranchCode(
                item.verificationId,
                this.branchCodeMappingByCampaignId[item.campaignId] );
        });
    }

    private hasBranchCodeInReportItems( items: ConversionReportItem[] ): boolean {
        return !!items && items.some( item => !!item.branchCode );
    }

    private extractBranchCode( verificationId: string,
            branchCodeMapping: CampaignConversionBranchCodeMapping ): string {
        if ( !verificationId || !branchCodeMapping
                || branchCodeMapping.targetIndex == null
                || branchCodeMapping.length == null
                || branchCodeMapping.length <= 0 ) {
            return '';
        }
        return verificationId.substring( branchCodeMapping.targetIndex,
            branchCodeMapping.targetIndex + branchCodeMapping.length );
    }
}
