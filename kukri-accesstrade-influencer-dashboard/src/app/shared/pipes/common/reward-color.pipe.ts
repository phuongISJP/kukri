import { Pipe, PipeTransform, Injectable } from '@angular/core';

@Pipe( { name: 'rewardColorPipe' })
@Injectable()
export class RewardColorPipe implements PipeTransform {

    transform( status: string ): string {
        let currentStatus = status.toLowerCase();
        if ( currentStatus == 'pending' || currentStatus == 'processing' 
            || currentStatus == 'underprocessing' || currentStatus == 'unpaid' ) {
            return 'text-danger';
        } else if ( currentStatus == 'rejected' ) {
            return 'text-secondary';
        } else if ( currentStatus == 'approved' ) {
            return 'text-primary';
        } else if ( currentStatus == 'paid' || currentStatus == 'claim' 
            || currentStatus == 'confirmed' ) {
            return 'text-success';
        }
        return 'text-success';
    }
}


