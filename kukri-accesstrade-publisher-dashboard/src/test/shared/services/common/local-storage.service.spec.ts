import { TestBed } from '@angular/core/testing';
import { LocalStorageService } from '../../../../app/shared/services/common/local-storage.service';

describe('LocalStorageService', () => {
    let service: LocalStorageService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [LocalStorageService]
        });
        service = TestBed.inject(LocalStorageService);
        localStorage.clear();
    });

    afterEach(() => {
        localStorage.clear();
    });

    it('setBooleanItem/getBooleanItem SHOULD roundtrip booleans', () => {
        service.setBooleanItem('flag', true);
        expect(service.getBooleanItem('flag')).toBeTruthy();

        service.setBooleanItem('flag', false);
        expect(service.getBooleanItem('flag')).toBeFalsy();
    });

    it('setItem/getStringItem SHOULD store and read string', () => {
        service.setItem('k', 'v');
        expect(service.getStringItem('k')).toBe('v');
    });

    it('getNumberItem SHOULD parse to number', () => {
        localStorage.setItem('n', '123');
        expect(service.getNumberItem('n')).toBe(123);
    });

    it('removeItem SHOULD remove stored key', () => {
        localStorage.setItem('k', 'v');
        expect(service.getStringItem('k')).toBe('v');
        service.removeItem('k');
        expect(service.getStringItem('k')).toBeNull();
    });

    it('getLength/getKey SHOULD reflect storage metadata', () => {
        expect(service.getLength()).toBe(0);
        localStorage.setItem('a', '1');
        localStorage.setItem('b', '2');
        expect(service.getLength()).toBe(2);
        const k0 = service.getKey(0);
        const k1 = service.getKey(1);
        expect([k0, k1].sort()).toEqual(['a', 'b']);
    });
});


