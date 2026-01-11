import {NextRequest, NextResponse} from "next/server";
import {http} from "@/lib/request";
import {ApiResponse} from "@/lib/apiRes";
import {useParams} from "next/dist/client/components/navigation";
import {API_GAME_LIST} from "@/config/APIConfig";

export async function GET(request: NextRequest) {
    const {vendorCode, language} = useParams();
    const res = await http.post<any>(API_GAME_LIST, {
        vendorCode: vendorCode,
        language: language
    });
    if (res.success) {
        return NextResponse.json(ApiResponse.success(res.message));
    } else {
        return NextResponse.json(ApiResponse.fail(500, res.message));
    }
}
