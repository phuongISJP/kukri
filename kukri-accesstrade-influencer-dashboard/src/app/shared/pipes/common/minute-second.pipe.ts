import { Injectable, Pipe, PipeTransform } from '@angular/core';
@Pipe( { name: 'minuteSeconds' } )
@Injectable()
export class MinuteSecondPipe implements PipeTransform {
    transform(value: number): string {
        const minutes: number = Math.floor((value % (1000 * 60 * 60)) / (1000 * 60));
        let seconds: any = Math.floor((value % (1000 * 60)) / 1000);
        seconds = seconds < 10 ? '0' + seconds : seconds;
        return minutes + ':' + seconds;
    }

}
