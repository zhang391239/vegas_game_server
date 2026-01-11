import {NextRequest, NextResponse} from "next/server";
import {http} from "@/lib/request";
import {ApiResponse} from "@/lib/apiRes";
import {API_USER_BALANCE} from "@/config/APIConfig";

export async function POST(request: NextRequest) {
    const {userCode} = await request.json();
    if (!userCode) {
        return NextResponse.json(ApiResponse.fail(500, "invalid params"));
    }
    const res = await http.post<any>(API_USER_BALANCE, {
        userCode: userCode,
    });
    if (res.success) {
        return NextResponse.json(ApiResponse.success(res.message));
    } else {
        return NextResponse.json(ApiResponse.fail(500, res.message));
    }
}
