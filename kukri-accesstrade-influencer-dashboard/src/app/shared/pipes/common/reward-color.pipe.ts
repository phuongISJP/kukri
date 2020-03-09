import { Pipe, PipeTransform, Injectable } from '@angular/core';

/**
 * Show color dependence reward status.
 */
@Pipe( { name: 'rewardColorPipe' })
@Injectable()
export class RewardColorPipe implements PipeTransform {

    transform( status: string ): string {
        if (status == 'pending' || status == 'processing') {
           return 'text-danger'; 
        }else if (status == 'rejected'){
            return 'text-secondary'; 
        }else if (status == 'approved'){
            return 'text-primary'; 
        }else if (status == 'paid'){
            return 'text-success'; 
        }
        return 'text-success';
    }
}


