import { Component, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { LocalStorageService } from 'src/app/shared';
import { localStorageName, sortBys, sortTypes } from '../../constants';
import { ProductSort } from '../../models';

@Component({
    selector: 'sort-drop-down',
    templateUrl: './sort-drop-down.component.html'
})
export class SortDropDownComponent {


    @Input() isShowProduct: boolean = false;
    @Input() isShowCreative: boolean = false;
    @Input() siteId: string;
    @Input() productSort: ProductSort;
    sortName: string = '';
    sortBy: string = '';
    sortType: string = '';
    sortBys = sortBys;
    sortTypes = sortTypes;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private localStorageService: LocalStorageService,
        private translate: TranslateService) {
        this.initSortElementFromLocalStorage();
    }

    initSortElementFromLocalStorage() {
        const sortByStorage = this.localStorageService.getStringItem(localStorageName.sortBy);
        const sortTypeStorage = this.localStorageService.getStringItem(localStorageName.sortType);
        const sortBy = this.getSortBy(sortByStorage);
        const sortType = this.getSortType(sortTypeStorage);
        this.initSortUrlParameter(sortBy, sortType);
    }

    sortProductCreative(sortBy, sortType) {
        let sortByValue: string = sortBy.value;
        this.translate.get(sortBy.value).subscribe((sortByValueTranslate:string) => {
            sortByValue = sortByValueTranslate;
        });
        if (sortBy == this.sortBys.DEFAULT) {
            this.sortName = sortByValue;
            const productSort: ProductSort = new ProductSort(this.productSort.keyword, this.productSort.brand, this.productSort.campaignCategoryType, null, null);
            this.router.navigate([], { relativeTo: this.route, queryParams: productSort, queryParamsHandling: 'merge', replaceUrl: true });
        } else {
            let sortTypeValue: string = sortType.value;
            this.translate.get('- '+sortType.value).subscribe((sortTypeValueTranslate:string) => {
                sortTypeValue = sortTypeValueTranslate;
            });
            this.sortName = [sortByValue, sortTypeValue].join(' ');
            const productSort: ProductSort = new ProductSort(this.productSort.keyword, this.productSort.brand, this.productSort.campaignCategoryType, sortBy.name, sortType.name);
            this.router.navigate([], { relativeTo: this.route, queryParams: productSort, queryParamsHandling: 'merge', replaceUrl: true });
            this.localStorageService.setItem(localStorageName.sortType, sortType.name);
        }
        this.localStorageService.setItem(localStorageName.sortBy, sortBy.name);
    }

    getSortBy(name: string) {
        for (const index in sortBys) {
            if (name == sortBys[index].name) {
                return sortBys[index];
            }
        }
        return sortBys.DEFAULT;
    }

    getSortType(name: string) {
        for (const index in sortTypes) {
            if (name == sortTypes[index].name) {
                return sortTypes[index];
            }
        }
        return sortTypes.DESC;
    }

    initSortUrlParameter(sortBy, sortType) {
        let sortByValue: string = sortBy.value;
        this.translate.get(sortBy.value).subscribe((sortByValueTranslate:string) => {
            sortByValue = sortByValueTranslate;
        });
        if (sortBy == this.sortBys.DEFAULT) {
            this.sortName = sortByValue;
            this.router.navigate([], { relativeTo: this.route, queryParams: { sortBy: null, sortType: null }, queryParamsHandling: 'merge', replaceUrl: true });
        } else {
            let sortTypeValue: string = sortType.value;
            this.translate.get('- '+sortType.value).subscribe((sortTypeValueTranslate:string) => {
                sortTypeValue = sortTypeValueTranslate;
            });
            this.sortName = [sortByValue, sortTypeValue].join(' ');
            this.router.navigate([], { relativeTo: this.route, queryParams: { sortBy: sortBy.name, sortType: sortType.name }, queryParamsHandling: 'merge', replaceUrl: true });
        }
    }
}
