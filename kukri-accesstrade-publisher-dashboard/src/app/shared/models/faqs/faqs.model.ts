/**
 * Created by Gregory Chong on 2017/11/16.
 */
import { env } from '../../../../environments/environment';

export class Faqs{
    public faqQuestion1:string;
    public faqAnswer1:string;
    public faqAnswer2:string;
    public faqAnswer3:string;
    public faqQuestion4:string;
    public faqAnswer7:string;
    public faqAnswer8:string;

    constructor(){

        if(env.countryCode == 'ID'){
            this.faqQuestion1 = "";
            this.faqAnswer1 = "\n     ";
            this.faqAnswer2 = ".";
            this.faqAnswer3 = " in available campaigns list and then click “apply” button on the top of campaigns list. \n     It takes about 48 hours for merchants to review and approve/reject your applications. \n     You can get affiliate link codes only after your applications are approved. ";
            this.faqQuestion4 = " not approved by ACCESSTRADE";
            this.faqAnswer7 = " between 15th and 31st every month. \n     The minimum amount for bank transfer is 200000 IDR.";
            this.faqAnswer8 = " info@accesstrade.co.id. \n     You can also chat with us in our publisher dashboard. Live chat is available on weekdays from 9:00 to 18:00.";
        }else{
            this.faqQuestion1 = " with Accesstrade"; 
            this.faqAnswer1 = "\n     1. Go to 'Account Settings' > 'Profile'\n     2. Go to 'Account Settings' >'Bank Account'\n     ";
            this.faqAnswer2 = ",you can go to menu 'Sites' under 'Account Settings' to add more websites or blogs and it takes about 2-3 days to review and approve/reject your websites.";
            this.faqAnswer3 = "  on platform\n\n     1.Avaliable Campaigns : You can see campaign description and click apply under this menu. \n     2.Applied Campaigns : All applied campaigns will be showed under this menu and it takes about 48 hours for merchants to review and approve/reject your applications. \n     3.Affiliate Campaigns : You can get affiliate link codes only after your applications are approved and it will be showed under this menu.";
            this.faqQuestion4 = " if my website has not been approved by ACCESSTRADE yet";

            if(env.countryCode == 'TH'){
                this.faqAnswer7 = " on 15th in every month (credit term 45 days). If it happen to be on weekend or public holiday, the reward will be transferred on next day. \n     The minimum amount for bank transfer is 500 THB.";
                this.faqAnswer8 = " support@accesstrade.co.th";
            }else if(env.countryCode == 'VN'){
                this.faqAnswer7 = " between 15th and 31st every month. \n     The minimum amount for bank transfer is 200000 VND.";
                this.faqAnswer8 = " support@accesstrade.vn";
            }
            
        }
    }
}
