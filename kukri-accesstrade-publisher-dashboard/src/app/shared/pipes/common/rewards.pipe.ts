import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Reward } from '../../models'
import { rewardType } from '../../constants';
import * as moment from 'moment';
import { ThousandsSeparatorPipe } from './thousands-separator.pipe';
import { LocalizationService } from '../../../shared/services/common/localization.service';

/**
 * Join names of an reward array by a separator.
 */
@Pipe( { name: 'rewards' } )
@Injectable()
export class RewardsPipe implements PipeTransform {

    constructor( private localizationService: LocalizationService ) { }

    transform( rewards: Reward[], merchantCountryCurrencyCode: string, publisherCountryCurrencyCode: string): string {
        if ( !rewards ) {
            return '';
        }
        const sortedRewards = rewards.map(( reward: Reward ) => {
            let name = reward.name;
            if ( reward.customerType ) {
                name = `${reward.customerType} - ${reward.name}`;
            }
            return new Reward( reward.id, name, reward.reward,
                reward.rewardByPublisherCountryCurrency, reward.type, reward.customerType );
        }).sort(( a, b ) => a.name.toLowerCase().localeCompare( b.name.toLowerCase() ) );
        return sortedRewards.map(( reward: Reward ) => {
            const thousandsSeparatorPipe = new ThousandsSeparatorPipe();
            const rewardAmount = thousandsSeparatorPipe.transform( reward.reward );
            let name = reward.name;
            if ( reward.customerType ) {
                name = `${this.localizationService.localize( 'Customer Type' )}: ${reward.name}`;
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
        }).map(item => `<li>${item}</li>`).join('');
    }

}