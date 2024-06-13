import { Item} from '../models';

/**
 *  BANK ACCOUNT 
 */
export const bankAccountTypes: Item<number>[] = [
    new Item("CURRENT", 1),
    new Item("SAVINGS", 2)
];


export const inCorrectOTPMessage: string = 'Incorrect OTP. Please try again';
export const otpSendSuccessMessage: string = 'A new OTP has been sent.';
export const expiredOTPMessage: string = 'The OTP has expired. Please try again';
export const otpMessage: string = 'To help keep your account and information secure we need to confirm your identity with a <b>One-Time Password</b> (OTP).';
export const otpVerificationStep: number[] = [1, 2];

export const bankAccountDetailsPath: string = 'dashboard/account/bank-account';
export const otpVerificationPath: string = 'dashboard/account/bank-account/otp-verification';

export const bankAccountEditPath: string = 'dashboard/account/bank-account/edit';

export const bankAccountNewPath: string = 'dashboard/account/bank-account/new';
