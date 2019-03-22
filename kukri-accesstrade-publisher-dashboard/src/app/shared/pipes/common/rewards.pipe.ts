import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Reward } from '../../models'
import { rewardType } from '../../constants';
import * as moment from 'moment';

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

        return rewards.map( function( reward: Reward ) {
            if ( reward.type == rewardType.cpaSales ) {
                return `${reward.name}(${reward.reward}%)`;
            }
            if (reward.rewardByPublisherCountryCurrency != null) {
                const now = moment().format('MMM YYYY');
                return `${reward.name}(${reward.reward} ${merchantCountryCurrencyCode} = ${reward.rewardByPublisherCountryCurrency} ${publisherCountryCurrencyCode}, ${now})`
            }
            return `${reward.name}(${reward.reward} ${merchantCountryCurrencyCode})`;
        } ).join( separator );
    }
}