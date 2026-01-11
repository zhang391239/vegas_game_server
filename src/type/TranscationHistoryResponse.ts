export enum TransactionStatus {
    Pending = 0,
    Success = 1,
    Failed = 2,
}

export interface TransactionHistoryResponse {
    id: number;
    userCode: string;
    roundId: string;
    wagerId: string;
    gameCode: string;
    vendorCode: string;
    amount: number;
    status: TransactionStatus;
    isFinished: boolean;
    isCanceled: boolean;
    beforeBalance: number;
    detail: string;
    createdAt: number;
    updatedAt: number;
}
