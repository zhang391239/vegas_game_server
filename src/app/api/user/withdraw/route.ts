import {NextRequest, NextResponse} from "next/server";
import {http} from "@/lib/request";
import {ApiResponse} from "@/lib/apiRes";
import {API_USER_WITHDRAW} from "@/config/APIConfig";

export async function POST(request: NextRequest) {
    const {vendorCode, userCode, balance} = await request.json();
    if (!userCode || !vendorCode) {
        return NextResponse.json(ApiResponse.fail(500, "invalid params"));
    }
    const res = await http.post<any>(API_USER_WITHDRAW, {
        vendorCode: vendorCode,
        userCode: userCode,
        balance: balance,
        orderNo: "1234567890"
    });
    if (res.success) {
        return NextResponse.json(ApiResponse.success(res.message));
    } else {
        return NextResponse.json(ApiResponse.fail(500, res.message));
    }
}
