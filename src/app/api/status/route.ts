import {NextRequest, NextResponse} from "next/server";
import {http} from "@/lib/request";
import {ApiResponse} from "@/lib/apiRes";
import {API_STATUS_URL} from "@/config/APIConfig";

export async function GET(request:NextRequest){
    const res = await http.get<any>(API_STATUS_URL);
    console.log(res);
    if (res.success) {
        return NextResponse.json(ApiResponse.success(true));
    } else {
        return NextResponse.json(ApiResponse.fail(500, res.message));
    }
}
