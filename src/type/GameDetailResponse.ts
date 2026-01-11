export interface GameDetailResponse {
    provider: string;
    vendorCode: string;
    gameId: string;
    gameCode: string;
    gameName: string;
    slug: string;
    thumbnail: string;
    updatedAt?: string;
    isNew: boolean;
    underMaintenance: boolean;
}
