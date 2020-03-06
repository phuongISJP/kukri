import { Pipe, PipeTransform, Injectable } from '@angular/core';

import { RewardReport } from '../../../shared/models';
/**
 * Join names of an item array by a separator.
 */
@Pipe( { name: 'rewarDisplayPipe' })
@Injectable()
export class RewarDisplayPipe implements PipeTransform {

    transform( rewardReport: RewardReport): string {
        if ( !rewardReport.reward && !rewardReport.status  ) {
            return '';
        }
        return `${rewardReport.reward}<br>${rewardReport.status}`.trim();
    }
}