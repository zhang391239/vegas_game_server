export interface GameResponse {
    provider: string;
    vendorCode: string;
    gameId: string;
    gameCode: string;
    gameName: string;
    slug: string;
    thumbnail: string;
    updatedAt: string;        // ISO 时间字符串
    isNew: boolean;
    underMaintenance: boolean;
}
