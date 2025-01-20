import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Reward } from '../../models'
import { rewardType } from '../../constants';
import * as moment from 'moment';
import { ThousandsSeparatorPipe } from './thousands-separator.pipe';

/**
 * Join names of an reward array by a separator.
 */
@Pipe( { name: 'rewards' } )
@Injectable()
export class RewardsPipe implements PipeTransform {

    transform( rewards: Reward[], merchantCountryCurrencyCode: string, publisherCurrencyCode: string, customerTypeLabel: string , maxRewardLabel: string): string {
        if ( !rewards ) {
            return '';
        }
        const sortedRewards = rewards.map( ( reward: Reward ) => {
            let name = reward.name ? reward.name: 'empty';
            if ( reward.customerTypeName ) {
                name = `${reward.customerTypeName} - ${reward.name}`;
            }
            return new Reward(
                reward.id,
                name,
                reward.previousReward,
                reward.reward,
                reward.maxPublisherReward,
                reward.rewardByPublisherCurrency,
                reward.type,
                reward.customerType,
                reward.customerTypeName,
                reward.isAllSameRewardAmount,
                reward.targetTimeFrom,
                reward.targetTimeTo,
                reward.isExpired );
        } ).sort( ( a, b ) => a.name.toLowerCase().localeCompare( b.name.toLowerCase() ) );
        return sortedRewards.map( ( reward: Reward ) => {
            const thousandsSeparatorPipe = new ThousandsSeparatorPipe();
            const rewardAmount = thousandsSeparatorPipe.transform( reward.reward );
            let name = reward.name;
            if ( reward.customerTypeName ) {
                name = `${customerTypeLabel}: ${reward.name}`;
            }
            let below = '~';
            if ( reward.isAllSameRewardAmount ) {
                below = '';
            }
            if ( reward.type === rewardType.cpaSales ) {
                let maxPublisherReward: string;
                if ( reward.maxPublisherReward > 0 ) {
                    maxPublisherReward = thousandsSeparatorPipe.transform( reward.maxPublisherReward );
                    return `${name}: ${below}${rewardAmount}% (${maxRewardLabel}: ${maxPublisherReward} ${merchantCountryCurrencyCode})`;
                }
                return `${name}: ${below}${rewardAmount}%`;
            }
            if ( reward.rewardByPublisherCurrency != null ) {
                const now = moment().format( 'MMM YYYY' );
                const rewardByPublisherCurrency = thousandsSeparatorPipe.transform( reward.rewardByPublisherCurrency );
                return `${name} (${below}${rewardByPublisherCurrency} ${publisherCurrencyCode})`;
            }
            return `${name} (${below}${rewardAmount} ${merchantCountryCurrencyCode})`;
        } ).map( item => `<li>${item}</li>` ).join( '' );
    }

}
