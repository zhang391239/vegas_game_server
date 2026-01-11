import {NextRequest, NextResponse} from "next/server";
import {http} from "@/lib/request";
import {ApiResponse} from "@/lib/apiRes";
import {API_CREATE_TOKEN} from "@/config/APIConfig";
import {env} from "@/lib/ENV";
const {API_CLIENT_ID,API_CLIENT_SECRET} = env;
export async function POST(request: NextRequest) {
    const res = await http.post<any>(API_CREATE_TOKEN,{
        clientId: API_CLIENT_ID,
        clientSecret: API_CLIENT_SECRET,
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
