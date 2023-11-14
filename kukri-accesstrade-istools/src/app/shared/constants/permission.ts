
export module Permissions {
    export const brandBiddingDetectionSettingEdit: string = "merchant_campaign:edit_brand_bidding_detection_setting";
    export const merchantCampaignEdit: string = "merchant_campaign:edit";
    export const publisherOnboardingEmailEdit: string = "email:edit_publisher_onboarding_email";
    export const publisherOnboardingEmailShow: string = "email:show_publisher_onboarding_email";
    export const influencerOnboardingEmailEdit: string = "email:edit_influencer_onboarding_email";
    export const influencerOnboardingEmailShow: string = "email:show_influencer_onboarding_email";
    export const confirmedDateUpdateCsv: string = "action_approval:confirmed_date_update_csv";
    export const campaignReferralSettingShow: string = "referral:view_campaign_setting";
    export const campaignReferralSettingEdit: string = "referral:edit_campaign_setting";
    export const paymentTaxMassUpdatePermission: string = "payment:payment_tax_mass_update";
    export const approvedToPendingOrRejected: string = "developer:approved_to_pending_or_rejected";
    export const rejectedToPendingOrApproved: string = "developer:rejected_to_pending_or_approved";
    export const pendingToApprovedOrRejected: string = "action_approval:mass_action_approve_csv";
    export const viewBonusReport: string = "report:view_bonus_report";
    export const searchConversionRankSettings: string = "automatic_update_conversion_rank_setting:view";
    export const createConversionRankSettings: string = "automatic_update_conversion_rank_setting:create";
    export const calculateConversionRankSettings: string = "automatic_update_conversion_rank_setting:calculate";
}
