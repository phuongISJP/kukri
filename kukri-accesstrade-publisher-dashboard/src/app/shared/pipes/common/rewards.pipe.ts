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

        return rewards.map( function( reward: Reward ) {
            const thousandsSeparatorPipe = new ThousandsSeparatorPipe();
            const rewardAmount = thousandsSeparatorPipe.transform( reward.reward );
            let name = reward.name;
            if ( reward.customerType != null && reward.customerType != "" ) {
                name = reward.customerType.concat( ' - ', reward.name );
            }
            if ( reward.type == rewardType.cpaSales ) {
                return `${name}(${rewardAmount}%)`;
            }
            if ( reward.rewardByPublisherCountryCurrency != null ) {
                const now = moment().format( 'MMM YYYY' );
                const rewardByPublisherCountryCurrency = thousandsSeparatorPipe.transform( reward.rewardByPublisherCountryCurrency );
                return `${name}(${rewardAmount} ${merchantCountryCurrencyCode} = ${rewardByPublisherCountryCurrency} ${publisherCountryCurrencyCode}, ${now})`
            }
            return `${name}(${rewardAmount} ${merchantCountryCurrencyCode})`;
        }).join( separator );
    }

}