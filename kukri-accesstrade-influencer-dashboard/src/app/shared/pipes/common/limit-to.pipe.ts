import { Pipe, PipeTransform, Injectable } from '@angular/core';
/**
 * Truncate string with limit.
 */
@Pipe( { name: 'truncatePipe' })
@Injectable()
export class TruncatePipe implements PipeTransform {

  transform(value: string, limit: number) : string {
    return value.length > limit ? value.substring(0, limit) + '...' : value;
  }
}