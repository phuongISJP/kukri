import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Item, Campaign } from '../../models'

/**
 * Check if at least one campaign is selected or not.
 */
@Pipe( {
    name: 'campaignSelected',
    pure: false
})
@Injectable()
export class CampaignSelectedPipe implements PipeTransform {
    transform( campaigns: Campaign[] ): boolean {

        for ( let i: number = 0; i < campaigns.length; i++ ) {
            if ( campaigns[i].isSelected ) {
                return true;
            }
        }

        return false;
    }
}