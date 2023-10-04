export class Email {
    email: string;
}
export class EmailCountryCode {
    email: string;
    countryCode: string;
    constructor(email?: string, countryCode?: string) {
        this.email = email;
        this.countryCode = countryCode;
    }
}
