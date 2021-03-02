
export module statusNames {
    export const enable : string = 'Enable';
    export const disable : string = 'Disable';
}

export module statusValues {
    export const enable : string = '1';
    export const disable : string = '0';
}

export const states = [
    { "name" : statusNames.enable, "value" : statusValues.enable },
    { "name" : statusNames.disable, "value" : statusValues.disable }
];

export const noProductfeedCreativeIdErrorMessage = 'Please prepare and enable the product feed first before integrating the campaign with ACCESSTRADE influencers.';
