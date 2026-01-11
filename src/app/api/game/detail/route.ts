import {NextRequest, NextResponse} from "next/server";
import {useParams} from "next/dist/client/components/navigation";
import {http} from "@/lib/request";
import {ApiResponse} from "@/lib/apiRes";
import {API_GAME_DETAIL} from "@/config/APIConfig";

export async function GET(request:NextRequest){
    const url = new URL(request.url);
    const vendorCode = url.searchParams.get("vendorCode");
    const gameCode = url.searchParams.get("gameCode");

    if (!vendorCode || !gameCode) {
        return NextResponse.json(ApiResponse.fail(500, "invalid params"));
    }
    const res = await http.post<any>(API_GAME_DETAIL, {
        vendorCode: vendorCode,
        gameCode: gameCode
    });
    if (res.success) {
        return NextResponse.json(ApiResponse.success(res.message));
    } else {
        return NextResponse.json(ApiResponse.fail(500, res.message));
    }
}
