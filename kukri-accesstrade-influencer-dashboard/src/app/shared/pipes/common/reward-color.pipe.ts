import { Pipe, PipeTransform, Injectable } from '@angular/core';

/**
 * Show color dependence reward status.
 */
@Pipe( { name: 'rewardColorPipe' })
@Injectable()
export class RewardColorPipe implements PipeTransform {

    transform( status: string ): string {
        var colorClass ='text-success';
        if (status == 'pending' || status == 'processing') {
            colorClass = 'text-danger'; 
        }else if (status == 'rejected'){
            colorClass = 'text-secondary'; 
        }else if (status == 'approved'){
            colorClass = 'text-primary'; 
        }else if (status == 'paid'){
            colorClass = 'text-success'; 
        }
        return colorClass;
    }
}


