import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { RewardSummarries } from '../../models'
import { rewardType } from '../../constants';
import * as moment from 'moment';
import { ThousandsSeparatorPipe } from './thousands-separator.pipe';

/**
 * Join names of an reward array by a separator.
 */
@Pipe( { name: 'rewardSummarries' } )
@Injectable()
export class MaximumRewardsSummariesPipe implements PipeTransform {

    transform( rewardSummarries: RewardSummarries[], merchantCountryCurrencyCode: string, publisherCurrencyCode: string): string {

        if ( !rewardSummarries ) {
            return '';
        }
        return rewardSummarries.map(( rewardSummarries: RewardSummarries ) => {
            const thousandsSeparatorPipe = new ThousandsSeparatorPipe();
            const rewardAmount = thousandsSeparatorPipe.transform( rewardSummarries.reward );
            let below = '~';
            if ( rewardSummarries.isAllSameRewardAmount ) {
                below = '';
            }
            if ( rewardSummarries.type == rewardType.cpaSales ) {
                return `${below}${rewardAmount}%`;
            }
            if ( rewardSummarries.rewardByPublisherCurrency != null ) {
                const now = moment().format( 'MMM YYYY' );
                const rewardByPublisherCurrency = thousandsSeparatorPipe.transform( rewardSummarries.rewardByPublisherCurrency );
                return `${below}${rewardByPublisherCurrency} ${publisherCurrencyCode}`
            }
            return `${below}${rewardAmount} ${merchantCountryCurrencyCode}`;
        }).map(item => `${item}`).join(' & ');
    }

}