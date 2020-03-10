import { Pipe, PipeTransform, Injectable } from '@angular/core';

import { RewardReport } from '../../../shared/models';

@Pipe( { name: 'rewardDisplayPipe' })
@Injectable()
export class RewardDisplayPipe implements PipeTransform {

    transform( rewardReport: RewardReport ): string {
        if ( !rewardReport.reward && !rewardReport.status ) {
            return '';
        }
        return `${rewardReport.reward}<br>${rewardReport.status}`;
    }
}