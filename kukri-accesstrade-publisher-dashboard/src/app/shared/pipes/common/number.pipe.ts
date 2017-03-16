import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Reward } from '../../models'
import { env } from '../../../../environments/environment';

/**
 * Chunk number.
 */
@Pipe({ name: 'number' })
@Injectable()
export class NumberPipe implements PipeTransform {

    transform(myNumber: number): string {
        if (!myNumber) {
            return '';
        }
        
        return myNumber.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); 
    }
}


