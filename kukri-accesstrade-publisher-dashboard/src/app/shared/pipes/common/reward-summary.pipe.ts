import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { RewardSummary } from '../../models'
import { rewardType } from '../../constants';
import * as moment from 'moment';
import { ThousandsSeparatorPipe } from './thousands-separator.pipe';

/**
 * Join names of an reward array by a separator.
 */
@Pipe( { name: 'rewardSummary' } )
@Injectable()
export class RewardSummaryPipe implements PipeTransform {

    transform( rewardSummary: RewardSummary, merchantCountryCurrencyCode: string, publisherCurrencyCode: string ): string {
        if ( !rewardSummary ) {
            return '';
        }
        const thousandsSeparatorPipe = new ThousandsSeparatorPipe();
        const rewardAmount = thousandsSeparatorPipe.transform( rewardSummary.reward );
        let below = '';
        if ( !rewardSummary.isAllSameReward ) {
            below = '~';
        }
        if ( rewardSummary.type == rewardType.cpaSales ) {
            return `(${below}${rewardAmount}%)`;
        }
        if ( rewardSummary.rewardByPublisherCurrency != null ) {
            const rewardByPublisherCurrency = thousandsSeparatorPipe.transform( rewardSummary.rewardByPublisherCurrency );
            return `(${below}${rewardByPublisherCurrency} ${publisherCurrencyCode})`;
        }
        return `(${below}${rewardAmount} ${merchantCountryCurrencyCode})`;
    }

}