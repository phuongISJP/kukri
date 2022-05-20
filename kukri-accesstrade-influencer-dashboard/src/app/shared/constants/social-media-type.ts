export module socialMediaType {
    export const other: string = 'OTHER';
    export const youtube: string = 'YOUTUBE';
    export const facebook: string = 'FACEBOOK';
    export const instagram: string = 'INSTAGRAM';
    export const twitter: string = 'TWITTER';
    export const tiktok: string = 'TIKTOK';
    export const pinterest: string = 'PINTEREST';
    export const twitch: string = 'TWITCH';
    export const linkedin: string = 'LINKEDIN';
    export const line: string = 'LINE';
};

export const SOCIAL_MEDIA_TYPE_URL = new Map<string, Array<string>>([
    ["YOUTUBE", ["youtube.com", "youtu.be"]],
    ["FACEBOOK", ["facebook.com", "fb.com"]],
    ["INSTAGRAM", ["instagram.com"]],
    ["TWITTER", ["twitter.com", "t.co"]],
    ["TIKTOK", ["tiktok.com"]],
    ["PINTEREST", ["pinterest"]],
    ["TWITCH", ["twitch.tv"]],
    ["LINKEDIN", ["linkedin.com", "lnkd.in"]],
    ["LINE", ["line.me"]]
]);