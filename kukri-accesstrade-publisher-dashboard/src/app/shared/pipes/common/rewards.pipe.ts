import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Reward } from '../../models'
import { rewardType } from '../../constants';

/**
 * Join names of an reward array by comma.
 */
@Pipe({ name: 'rewards' })
@Injectable()
export class RewardsPipe implements PipeTransform {

    transform(rewards: Reward[]): string {
        return rewards.map( function( reward: Reward ) {
            if (reward.type == rewardType.cpaSales) {
                return reward.name;
            }
            
            return reward.name + `(${reward.reward})`;
        }).join( ',' );
    }
}