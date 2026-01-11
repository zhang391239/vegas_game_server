import {NextRequest, NextResponse} from "next/server";
import {http} from "@/lib/request";
import {ApiResponse} from "@/lib/apiRes";
import {useParams} from "next/dist/client/components/navigation";
import {API_BETTING_HISTORY_BY_DATE} from "@/config/APIConfig";

export async function GET(request: NextRequest) {
    const url = new URL(request.url);
    const vendorCode = url.searchParams.get("vendorCode");
    const startDate = url.searchParams.get("startDate");
    const limit = url.searchParams.get("limit");

    if (!vendorCode || !startDate || !limit) {
        return NextResponse.json(ApiResponse.fail(500, "invalid params"));
    }
    const res = await http.post<any>(API_BETTING_HISTORY_BY_DATE, {
        vendorCode:vendorCode,
        startDate:startDate,
        limit:limit,
    });
    if (res.success) {
        return NextResponse.json(ApiResponse.success(res.message));
    } else {
        return NextResponse.json(ApiResponse.fail(500, res.message));
    }
}
