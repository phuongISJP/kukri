import { Pipe, PipeTransform, Injectable } from '@angular/core';
/**
 * Truncate string with limit.
 */
@Pipe( { name: 'limitToPipe' })
@Injectable()
export class TruncatePipe implements PipeTransform {

  transform(value: string, limit: number) : string {
    let trail = '...';
    return value.length > limit ? value.substring(0, limit) + trail : value;
  }

}