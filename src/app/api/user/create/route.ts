import {NextRequest, NextResponse} from "next/server";
import {http} from "@/lib/request";
import {ApiResponse} from "@/lib/apiRes";
import {API_CREATE_TOKEN, API_USER_CREATE} from "@/config/APIConfig";

export async function POST(request: NextRequest) {
    const res = await http.post<any>(API_USER_CREATE,{
        userCode: "",
    });
    if (res.success) {
        return NextResponse.json(ApiResponse.success({
            token: res.token,
            expiration: res.expiration,
        }));
    } else {
        return NextResponse.json(ApiResponse.fail(500, res.message));
    }
}
