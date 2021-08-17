import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { RewardDetails } from '../../../shared/models';
import { availableCurrencies } from "../../../shared/constants/common";
import { LocalizationService } from "../../../shared/services";

/**
 * Reward boundary in list.
 */
@Pipe( { name: 'rewardBoundary' })
@Injectable()
export class RewardBoundaryPipe implements PipeTransform {

    readonly numberSeparators = {
        ID: '.',
        MY: ',',
        SG: ',',
        TH: ',',
        VN: '.',
    }

    constructor(private localizationService: LocalizationService) {}

    transform( rewards: RewardDetails[], countryCode: string, rewardDisplayKey: string ): string {
        if ( !rewards || rewards.length == 0 ) {
            return '';
        }
        const currency = availableCurrencies.find( item => item.name === countryCode ).value;
        const amountSold: RewardDetails[] = rewards.filter( reward => reward.rate != null );
        const fixAmount: RewardDetails[] = rewards.filter( reward => reward.rate == null );
        if ( amountSold.length > 0 && fixAmount.length > 0 ) {
            return `${this.formatRewardPrice( fixAmount, countryCode, currency )}${this.formatRewardDisplayKey( rewardDisplayKey )}`
            +`<br>${this.formatRewardPrice( amountSold, countryCode, currency )}${this.formatRewardDisplayKey( rewardDisplayKey )}${this.formatRewardRate( amountSold )}`;
        };
        return `${this.formatRewardPrice( rewards, countryCode, currency )}${this.formatRewardDisplayKey( rewardDisplayKey )}${this.formatRewardRate( rewards )}`;
    }

    formatRewardPrice( rewards: RewardDetails[], countryCode: string, currency: string): string {
        const minReward: number = Math.min.apply( Math, rewards.map( reward => reward.price ) );
        const maxReward: number = Math.max.apply( Math, rewards.map( reward => reward.price ) );
        if ( !maxReward || maxReward == 0 ) {
            return '';
        }
        const minRewardAmount: string = this.formatAmount( minReward, countryCode );
        const maxRewardAmount: string = this.formatAmount( maxReward, countryCode );
        return minRewardAmount == maxRewardAmount ? `${currency}${minRewardAmount}`
            : `${currency}${minRewardAmount}~${maxRewardAmount}`;
    }

    formatRewardRate( rewards: RewardDetails[] ): string {
        const minRate = this.getPercentage( Math.min.apply( Math, rewards.map( reward => reward.rate ) ) );
        const maxRate = this.getPercentage( Math.max.apply( Math, rewards.map( reward => reward.rate ) ) );
        if ( !maxRate || maxRate == 0 ) {
            return '';
        }
        return minRate == maxRate ? ` (${minRate}%)` : ` (${minRate}~${maxRate}%)`;
    }

    formatAmount( amount: number, countryCode: string ): string {
        if ( amount == null ) {
            return '';
        }
        const roundedAmount: string = this.roundAmount( amount, countryCode );
        return `${roundedAmount.replace( /\B(?=(\d{3})+(?!\d))/g, this.numberSeparators[countryCode] )}`;
    }

    roundAmount( amount: number, countryCode: string ): string {
        if ( countryCode == 'MY' || countryCode == 'SG' || ( countryCode == 'TH' && this.isDouble( amount ) ) ) {
            return amount.toFixed( 2 );
        } else {
            return Math.ceil( amount ) + '';
        }
    }

    isDouble( amount: number ) {
        return Math.round( amount ) != amount;
    }

    getPercentage( rate: number ): number {
        return Math.floor( rate * 100 );
    }

    formatRewardDisplayKey( rewardDisplayKey: string ): string {
        return ` ${this.localizationService.localize( rewardDisplayKey )}`;
    }
}