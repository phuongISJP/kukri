/**
 * NumberService Tests
 * Tests for number utility service providing signum and absolute value calculations
 */

import { TestBed } from '@angular/core/testing';
import { NumberService } from './number.service';

describe('NumberService Test', () => {
    let underTest: NumberService;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [NumberService]
        });
        underTest = TestBed.inject(NumberService);
    });

    it('SHOULD be created WHEN service is instantiated', () => {
        // then
        expect(underTest).toBeTruthy();
    });

    it('Method getSignumOf SHOULD return arrow_upward WHEN number is positive', () => {
        // given
        const positiveNumbers = [10, 0.5, 1000];

        // when/then
        positiveNumbers.forEach(num => {
            expect(underTest.getSignumOf(num)).toBe('arrow_upward');
        });
    });

    it('Method getSignumOf SHOULD return arrow_upward WHEN number is zero', () => {
        // given
        const zeroValue = 0;

        // when
        const result = underTest.getSignumOf(zeroValue);

        // then
        expect(result).toBe('arrow_upward');
    });

    it('Method getSignumOf SHOULD return arrow_downward WHEN number is negative', () => {
        // given
        const negativeNumbers = [-10, -0.5, -1000];

        // when/then
        negativeNumbers.forEach(num => {
            expect(underTest.getSignumOf(num)).toBe('arrow_downward');
        });
    });

    it('Method getAbsoluteValueOf SHOULD return same value WHEN number is positive', () => {
        // given
        const positiveNumbers = [10, 0.5, 1000];

        // when/then
        positiveNumbers.forEach(num => {
            expect(underTest.getAbsoluteValueOf(num)).toBe(num);
        });
    });

    it('Method getAbsoluteValueOf SHOULD return zero WHEN number is zero', () => {
        // given
        const zeroValue = 0;

        // when
        const result = underTest.getAbsoluteValueOf(zeroValue);

        // then
        expect(result).toBe(0);
    });

    it('Method getAbsoluteValueOf SHOULD return positive value WHEN number is negative', () => {
        // given
        const testCases = [
            { input: -10, expected: 10 },
            { input: -0.5, expected: 0.5 },
            { input: -1000, expected: 1000 }
        ];

        // when/then
        testCases.forEach(testCase => {
            expect(underTest.getAbsoluteValueOf(testCase.input)).toBe(testCase.expected);
        });
    });
});
