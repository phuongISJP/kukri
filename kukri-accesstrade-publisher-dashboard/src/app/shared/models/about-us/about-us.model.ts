/**
 * Created by Gregory Chong on 2017/12/25.
 */
import { CountryOffice } from "./country-office.model";

export class CountryCompany{
    public name: string;
    public email: string;
    public phone: string;
    public website: string;
    public facebook: string;
    public twitterHandle: string;
    public twitterLink: string;
    public offices: CountryOffice[] = [];
}
