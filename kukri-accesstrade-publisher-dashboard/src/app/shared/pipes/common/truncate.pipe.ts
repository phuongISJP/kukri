import { Pipe, PipeTransform, Injectable } from '@angular/core';

@Pipe( { name: 'truncatePipe' })
@Injectable()
export class TruncatePipe implements PipeTransform {

  transform(value: string, limit: number) : string {
      if ( value == null ) {
          return null;
    }
    return value.length > limit ? value.substring(0, limit) + '...' : value;
  }
}