import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

export function AutoUnsubscribe(): ClassDecorator {
    return ( constructor: any ) => {
        const original = constructor.prototype.ngOnDestroy;

        constructor.prototype.ngOnDestroy = () => {
            if ( this.unsubscribe$ ) {
                this.unsubscribe$.next();
                this.unsubscribe$.complete();
            }
            if ( original && typeof original === 'function' ) {
                original.apply( this, arguments );
            }
        };
    };
}

export function Unsubscribable(): PropertyDecorator {
    return ( target: any, propertyKey: string | symbol ) => {
        const unsubscribe$ = new Subject<void>();
        Object.defineProperty( target, 'unsubscribe$', {
            value: unsubscribe$,
            writable: false,
            configurable: false,
        } );
        const original = target[propertyKey];
        target[propertyKey] = ( ...args: any[] ) => {
            return original.apply( this, args ).pipe( takeUntil( unsubscribe$ ) );
        };
    };
}
