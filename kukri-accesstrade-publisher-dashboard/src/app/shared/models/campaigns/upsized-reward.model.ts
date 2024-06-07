export class UpsizedReward {
    constructor(
        public type: string,
        public name: string,
        public reward: number,
        public customerType: string,
        public targetTimeFrom: string,
        public targetTimeTo: string,
        public isExpired: boolean
    ) {
    }
}
