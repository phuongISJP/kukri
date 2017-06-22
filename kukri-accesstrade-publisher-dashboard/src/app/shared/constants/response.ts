/**
 * Created by n_ngo on 2017/06/19.
 */
export module ResponseStatusCodes{
    export const OK200 = 200;
    export const OK202 = 202;
    export const badRequest400 = 400;
    export const notFound404 = 404;
}

export module ResponseMessageAfterApplyCampaign{
    export const msg200Code = "You have successfully applied for an affiliation with the selected campaigns.";
    export const msg202Code = "You have successfully applied for an affiliation with the selected campaigns. The creatives of the campaigns that were approved automatically will be available for your use in 10 minutes.";
    export const msg400Code = "Some of the selected campaigns were invalid. Please double-check the campaigns you have selected and resend the application request.";
    export const msgUnknownCode = "Failed to apply for an affiliation with the selected campaigns.";
}
