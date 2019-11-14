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

    transform( rewards: Reward[], merchantCountryCurrencyCode: string, publisherCountryCurrencyCode: string, separator: string = '<br/>' ): string {
        if ( !rewards ) {
            return '';
        }
        const sortedRewards = rewards.map(( reward: Reward ) => {
            let name = reward.name;
            if ( reward.customerType ) {
                name = reward.customerType.concat( ' - ', reward.name );
            }
            return new Reward( reward.id, name, reward.reward,
                reward.rewardByPublisherCountryCurrency, reward.type, reward.customerType );
        }).sort(( a, b ) => a.name.toLowerCase().localeCompare( b.name.toLowerCase() ) );
        return sortedRewards.map(( reward: Reward ) => {
            const thousandsSeparatorPipe = new ThousandsSeparatorPipe();
            const rewardAmount = thousandsSeparatorPipe.transform( reward.reward );
            if ( reward.type == rewardType.cpaSales ) {
                return `${reward.name}(${rewardAmount}%)`;
            }
            if ( reward.rewardByPublisherCountryCurrency != null ) {
                const now = moment().format( 'MMM YYYY' );
                const rewardByPublisherCountryCurrency = thousandsSeparatorPipe.transform( reward.rewardByPublisherCountryCurrency );
                return `${reward.name}(${rewardAmount} ${merchantCountryCurrencyCode} = ${rewardByPublisherCountryCurrency} ${publisherCountryCurrencyCode}, ${now})`
            }
            return `${reward.name}(${rewardAmount} ${merchantCountryCurrencyCode})`;
        }).join( separator );
    }

}