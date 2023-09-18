import { Injectable, Pipe, PipeTransform } from "@angular/core";

@Pipe({ name: 'curlyCracket' })
@Injectable()
export class CurlyCracketPipe implements PipeTransform{
    transform(value: string): string {
        // input Abc def => output {Abc Def}
        if (!value) {
            return '';
        } else {
            return '{' + value + '}';
        }
    }
}

