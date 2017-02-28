import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Item, Campaign } from '../../models'

/**
 * Filter campaigns by a keyword.
 */
@Pipe( { name: 'campaignFilter' })
@Injectable()
export class CampaignFilterPipe implements PipeTransform {
    transform( campaigns: Campaign[], keyword: string ): Campaign[] {
        if ( !keyword ) {
            return campaigns;
        }

        return campaigns.filter(
            ( campaign: Campaign ) => {
                return campaign.name.toLowerCase().indexOf( keyword.toLowerCase() ) !== -1;
            }
        );
    }
}