/**
 * Created by Gregory Chong on 2017/12/25.
 */
import { AddressDetails } from "./address-details.model";

export class CompanyDetails{
    public name: string;
    public email: string;
    public phone: string;
    public website: string;
    public facebook: string;
    public twitterHandle: string;
    public twitterLink: string;
    public addresses: AddressDetails[] = [];
}
