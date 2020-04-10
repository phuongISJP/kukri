import { Pipe, PipeTransform, Injectable } from '@angular/core';

@Pipe( { name: 'rewardColorPipe' })
@Injectable()
export class RewardColorPipe implements PipeTransform {

    transform( status: string ): string {
        const currentStatus = status.toLowerCase();
        if ( currentStatus == 'paid' || currentStatus == 'claim' || currentStatus == 'confirmed' ) {
            return 'text-success';
        } else if ( currentStatus == 'approved' ) {
            return 'text-primary';
        } else if ( currentStatus == 'rejected' ) {
            return 'text-secondary';
        }
        return 'text-danger';
    }
}


