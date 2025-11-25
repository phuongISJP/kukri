/**
 * CampaignTabService Tests
 * Tests for campaign tab management service handling campaign selection and tab closing events
 */

import { TestBed } from '@angular/core/testing';
import { CampaignTabService } from './campaign-tab.service';
import { SelectedCampaign } from '../../models';

describe('CampaignTabService Test', () => {
    let underTest: CampaignTabService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [CampaignTabService]
        });
        underTest = TestBed.inject(CampaignTabService);
    });

    it('SHOULD be created WHEN service is instantiated', () => {
        // then
        expect(underTest).toBeTruthy();
    });

    it('Method selectCampaign SHOULD emit selected campaign WHEN called', (done) => {
        // given
        const mockSelectedCampaign: any = {
            campaignId: 123,
            campaignName: 'Test Campaign',
            siteId: 456
        };

        // when
        underTest.selectedCampaign.subscribe((campaign: any) => {
            // then
            expect(campaign).toEqual(mockSelectedCampaign);
            expect(campaign.campaignId).toBe(123);
            expect(campaign.campaignName).toBe('Test Campaign');
            done();
        });

        underTest.selectCampaign(mockSelectedCampaign);
    });

    it('Method selectCampaign SHOULD handle multiple selections WHEN called multiple times', () => {
        // given
        const campaigns: any[] = [
            { campaignId: 1, campaignName: 'Campaign 1', siteId: 100 },
            { campaignId: 2, campaignName: 'Campaign 2', siteId: 200 },
            { campaignId: 3, campaignName: 'Campaign 3', siteId: 300 }
        ];
        const receivedCampaigns: any[] = [];

        underTest.selectedCampaign.subscribe((campaign: any) => {
            receivedCampaigns.push(campaign);
        });

        // when
        campaigns.forEach(campaign => underTest.selectCampaign(campaign));

        // then
        expect(receivedCampaigns.length).toBe(3);
        expect((receivedCampaigns[0] as any).campaignId).toBe(1);
        expect((receivedCampaigns[1] as any).campaignId).toBe(2);
        expect((receivedCampaigns[2] as any).campaignId).toBe(3);
    });

    it('Method selectedCampaign$ SHOULD allow subscription WHEN observable is subscribed', (done) => {
        // given
        const testCampaign: any = {
            campaignId: 999,
            campaignName: 'Observable Test',
            siteId: 111
        };

        // when
        underTest.selectedCampaign.subscribe((campaign: any) => {
            if (campaign && campaign.campaignId === 999) {
                // then
                expect(campaign).toEqual(testCampaign);
                done();
            }
        });

        underTest.selectCampaign(testCampaign);
    });

    it('Method closedTabs$ SHOULD allow subscription WHEN observable is subscribed', (done) => {
        // given
        let subscriptionActive = false;

        // when
        const subscription = underTest.closedTabs.subscribe(() => {
            subscriptionActive = true;
        });

        // then
        expect(subscription).toBeDefined();
        subscription.unsubscribe();
        done();
    });
});
