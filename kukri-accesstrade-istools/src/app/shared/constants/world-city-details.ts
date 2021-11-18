import { WorldCityDetails } from "../../shared/models/";

export const defaultWorldCityDetails = {
    'ID' : [ new WorldCityDetails( 'Jakarta', 'Indonesia') ],
    'MY' : [ new WorldCityDetails( 'Kuala Lumpur', 'Malaysia') ],
    'SG' : [ new WorldCityDetails( 'Singapore', 'Singapore') ],
    'TH' : [ new WorldCityDetails( 'Bangkok', 'Thailand') ],
    'VN' :
    [
        new WorldCityDetails( 'Haiphong', 'Vietnam'),
        new WorldCityDetails( 'Ho Chi Minh City', 'Vietnam'),
        new WorldCityDetails( 'Hanoi', 'Vietnam'),
        new WorldCityDetails( 'Cần Thơ', 'Vietnam'),
        new WorldCityDetails( 'Đà Nẵng', 'Vietnam')
    ]
};