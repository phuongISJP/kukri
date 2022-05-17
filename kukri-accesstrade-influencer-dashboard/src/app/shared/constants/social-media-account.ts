import { TotalFollowerLevel } from "../models/social-media-account";

export const totalFollowerLevels = [
    new TotalFollowerLevel('LEVEL1','0 ~ 999', true),
    new TotalFollowerLevel('LEVEL2','1000 ~ 9999'),
    new TotalFollowerLevel('LEVEL3','More than 10,000')
] 

export const defaultSiteName = 'Influencer\'s best selection'