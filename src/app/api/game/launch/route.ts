import {NextRequest, NextResponse} from "next/server";
import {useParams} from "next/dist/client/components/navigation";
import {http} from "@/lib/request";
import {ApiResponse} from "@/lib/apiRes";
import {API_GAME_DETAIL} from "@/config/APIConfig";

export async function POST(request:NextRequest){
    const {vendorCode, gameCode,language,userCode,lobbyUrl} = await request.json();
    if(!vendorCode || !gameCode || !language || !userCode){
        return NextResponse.json(ApiResponse.fail(500, "invalid params"));
    }
    const res = await http.post<any>(API_GAME_DETAIL, {
        vendorCode: vendorCode,
        gameCode: gameCode,
        userCode: userCode,
        language: language,
        lobbyUrl:lobbyUrl
    });
    if (res.success) {
        return NextResponse.json(ApiResponse.success(res.message));
    } else {
        return NextResponse.json(ApiResponse.fail(500, res.message));
    }
}
