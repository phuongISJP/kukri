import { Pipe, PipeTransform, Injectable } from '@angular/core';

import { RewardReport } from '../../../shared/models';

@Pipe( { name: 'rewardDisplayPipe' })
@Injectable()
export class RewardDisplayPipe implements PipeTransform {

    transform( reward: number, status: string ): string {
        if ( !reward && !status ) {
            return '';
        }
        status = status.toLowerCase();
        if ( status == 'underprocessing' ) {
            status = 'processing';
        }
        if ( status == 'claim' || status == 'confirmed' ) {
            status = 'paid';
        }
        return `${reward}<br>${status}`;
    }
}