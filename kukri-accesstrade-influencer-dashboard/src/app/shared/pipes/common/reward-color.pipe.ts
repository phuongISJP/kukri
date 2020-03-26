import { Pipe, PipeTransform, Injectable } from '@angular/core';

@Pipe( { name: 'rewardColorPipe' })
@Injectable()
export class RewardColorPipe implements PipeTransform {

    transform( status: string ): string {
        status = status.toLowerCase();
        if ( status == 'pending' || status == 'processing' ) {
            return 'text-danger';
        } else if ( status == 'REJECTED' ) {
            return 'text-secondary';
        } else if ( status == 'APPROVED' ) {
            return 'text-primary';
        } else if ( status == 'PAID' ) {
            return 'text-success';
        }
        return 'text-success';
    }
}


