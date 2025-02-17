export class UpsizedReward {
    constructor(
        public type: string,
        public name: string,
        public previousReward: number,
        public reward: number,
        public customerType: string,
        public targetTimeFrom: string,
        public targetTimeTo: string,
        public isExpired: boolean
    ) {
    }
}
