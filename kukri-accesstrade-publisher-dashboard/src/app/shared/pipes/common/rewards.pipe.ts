import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Reward } from '../../models'
import { rewardType } from '../../constants';
import { env } from '../../../../environments/environment';

/**
 * Join names of an reward array by a separator.
 */
@Pipe( { name: 'rewards' } )
@Injectable()
export class RewardsPipe implements PipeTransform {

    transform( rewards: Reward[], currency: string, separator: string = '<br/>' ): string {
        if ( !rewards ) {
            return '';
        }

        return rewards.map( function( reward: Reward ) {
            if ( reward.type == rewardType.cpaSales ) {
                return reward.name + ' ' + `(${reward.reward}%)`;
            }

            return reward.name + `(${reward.reward}` + ' ' + currency + `)`;
        } ).join( separator );
    }
}