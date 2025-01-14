import { createAction, props } from '@ngrx/store';
import { AccountChecking } from '../../shared';

export const loadAccountSettingChecking = createAction('[Account] Account Settings Checking Request');
export const accountSettingsCheckingSuccess = createAction('[Account] Account Settings Checking Success', props<AccountChecking>());
export const accountSettingsCheckingFailure = createAction('[Account] Account Settings Checking Failure', props<{ error: any }>());

export const loadAccountDetails = createAction('[Account] Account Details Request');
export const accountDetailsSuccess = createAction('[Account] Account Details Success', props<{accountDetails: any}>());
export const accountDetailsFailure = createAction('[Account] Account Details Failure', props<{ error: any }>());

export const updatePasswordSuccess = createAction('[Account] Update Password Success');
