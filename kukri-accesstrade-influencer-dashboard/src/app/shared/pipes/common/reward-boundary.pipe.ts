import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { RewardDetails } from '../../../shared/models';
import { availableCurrencies } from "../../../shared/constants/common";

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

    transform( rewards: RewardDetails[], countryCode: string, rewardDisplayKey: string ): string {
        if ( !rewards || rewards.length == 0 ) {
            return '';
        }
        const currency = availableCurrencies.find( item => item.name === countryCode ).value;
        const amountSold: RewardDetails[] = rewards.filter( reward => reward.rate != null );
        const fixAmount: RewardDetails[] = rewards.filter( reward => reward.rate == null );
        if ( amountSold.length > 0 && fixAmount.length > 0 ) {
            return `${this.formatRewardPrice( fixAmount, countryCode, currency, rewardDisplayKey )}${this.formatRewardRate( fixAmount )} ${this.formatRewardPrice( amountSold, countryCode, currency, rewardDisplayKey )}${this.formatRewardRate( amountSold )}`;
        };
        return `${this.formatRewardPrice( rewards, countryCode, currency, rewardDisplayKey )}${this.formatRewardRate( rewards )}`;
    }

    formatRewardPrice( rewards: RewardDetails[], countryCode: string, currency: string, rewardDisplayKey: string ): string {
        const minReward: number = Math.min.apply( Math, rewards.map( reward => reward.price ) );
        const maxReward: number = Math.max.apply( Math, rewards.map( reward => reward.price ) );
        if ( !maxReward || maxReward == 0 ) {
            return '';
        }
        const minRewardAmount: string = this.formatAmount( minReward, countryCode );
        const maxRewardAmount: string = this.formatAmount( maxReward, countryCode );
        return minRewardAmount == maxRewardAmount ? `${currency}${minRewardAmount} ${rewardDisplayKey}`
            : `${currency}${minRewardAmount}~${maxRewardAmount} ${rewardDisplayKey}`;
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
        if ( !amount ) {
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
}