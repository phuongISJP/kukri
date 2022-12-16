import {Injectable, Pipe, PipeTransform} from '@angular/core';

@Pipe( { name: 'emptyValToDash' } )
@Injectable()
export class EmptyValToDashPipe implements PipeTransform {

  transform(value: any): any {
    return value ? value : '-';
  }

}
