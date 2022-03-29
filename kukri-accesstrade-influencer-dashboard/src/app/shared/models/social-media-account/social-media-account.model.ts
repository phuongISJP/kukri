export class SocialMediaAccount{
    accountId: number;
    name: string;
    url: string;
    totalFollowers: string;
    categories: string[];
    constructor(accountId: number, name: string, url: string, totalFollowers: string, categories: string[]){
        this.accountId = accountId;
        this.name = name;
        this.url = url;
        this.totalFollowers = totalFollowers;
        this.categories = categories;
    }
}