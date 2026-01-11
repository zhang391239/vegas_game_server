export interface BettingHistoryResponse {
    id: number;
    userCode: string;
    roundId: string;
    gameCode: string;
    vendorCode: string;
    betAmount: number;
    winAmount: number;
    beforeBalance: number;
    afterBalance: number;
    detail: string;
    status: number;
    createdAt: number;   // 时间戳（秒）
    updatedAt: number;   // 时间戳（秒）
}
