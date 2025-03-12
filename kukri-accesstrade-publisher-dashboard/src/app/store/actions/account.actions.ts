import { createAction, props } from '@ngrx/store';
import { AccountChecking } from '../../shared';

export const loadAccountSettingChecking = createAction('[Account] Account Settings Checking Request');
export const accountSettingsCheckingSuccess = createAction('[Account] Account Settings Checking Success', props<AccountChecking>());
export const accountSettingsCheckingFailure = createAction('[Account] Account Settings Checking Failure', props<{ error: any }>());

export const loadAccountDetails = createAction('[Account] Account Details Request');
export const accountDetailsSuccess = createAction('[Account] Account Details Success', props<{accountDetails: any}>());
export const accountDetailsFailure = createAction('[Account] Account Details Failure', props<{ error: any }>());

export const loadCurrency = createAction('[Account] Get Currency  Request');
export const loadCurrencySuccess = createAction('[Account] Get Currency Success', props<{currency: string}>() );
export const loadCurrencyFailure = createAction('[Account] Get Currency Failure', props<{ error: any }>() );

export const updatePasswordSuccess = createAction('[Account] Update Password Success');

export const loadPublisherCurrency = createAction('[Account] Publisher Currency Request');
export const publisherCurrencySuccess = createAction('[Account] Publisher Currency Success', props<{ currency: string }>());
export const publisherCurrencyFailure = createAction('[Account] Publisher Currency Failure', props<{ error: any }>());
