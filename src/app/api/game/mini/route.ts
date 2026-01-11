import {NextRequest, NextResponse} from "next/server";
import {http} from "@/lib/request";
import {ApiResponse} from "@/lib/apiRes";
import {API_MINI_GAME_LIST} from "@/config/APIConfig";

export async function GET(request:NextRequest){
    const res = await http.get<any>(API_MINI_GAME_LIST);
    if (res.success) {
        return NextResponse.json(ApiResponse.success(res.message));
    } else {
        return NextResponse.json(ApiResponse.fail(500, res.message));
    }
}
