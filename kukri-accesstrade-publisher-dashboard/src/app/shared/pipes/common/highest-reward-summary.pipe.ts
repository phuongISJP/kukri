import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { HighestRewardSummaries } from '../../models';
import { rewardType } from '../../constants';
import * as moment from 'moment';
import { ThousandsSeparatorPipe } from './thousands-separator.pipe';

/**
 * Join names of an reward array by a separator.
 */
@Pipe( { name: 'highestRewardSummaries' } )
@Injectable()
export class HighestRewardSummariesPipe implements PipeTransform {

    transform( highestRewardSummaries: HighestRewardSummaries[], merchantCountryCurrencyCode: string, publisherCurrencyCode: string): string {

        if ( !highestRewardSummaries ) {
            return '';
        }
        return highestRewardSummaries.map( ( rewardSummaries: HighestRewardSummaries ) => {
            const thousandsSeparatorPipe = new ThousandsSeparatorPipe();
            const rewardAmount = thousandsSeparatorPipe.transform( rewardSummaries.reward );
            let below = '~';
            if ( rewardSummaries.isAllSameRewardAmount ) {
                below = '';
            }
            if ( rewardSummaries.type == rewardType.cpaSales ) {
                return `${below}${rewardAmount}%`;
            }
            if ( rewardSummaries.rewardByPublisherCurrency != null ) {
                const now = moment().format( 'MMM YYYY' );
                const rewardByPublisherCurrency = thousandsSeparatorPipe.transform( rewardSummaries.rewardByPublisherCurrency );
                return `${below}${rewardByPublisherCurrency} ${publisherCurrencyCode}`
            }
            return `${below}${rewardAmount} ${merchantCountryCurrencyCode}`;
        }).map( item => `${item}` ).join( ' & ' );
    }

}
