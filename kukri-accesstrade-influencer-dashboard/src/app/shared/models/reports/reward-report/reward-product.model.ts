export class RewardProduct {
    public reward: number;
    public unitPrice: number;
    public quantity: number;
    public categoryId: string;
    public productId: string;
    public status: string;

    constructor( reward: number, unitPrice: number, quantity: number, categoryId: string, productId: string, status: string ) {
        this.reward = reward;
        this.unitPrice = unitPrice;
        this.quantity = quantity;
        this.categoryId = categoryId;
        this.productId = productId;
        this.status = status;
    }
}