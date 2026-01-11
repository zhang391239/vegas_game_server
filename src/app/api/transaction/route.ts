import {NextRequest, NextResponse} from "next/server";
import {http} from "@/lib/request";
import {ApiResponse} from "@/lib/apiRes";
import {useParams} from "next/dist/client/components/navigation";
import {API_TRANSACTION_HISTORY_BY_ID} from "@/config/APIConfig";

export async function GET(request: NextRequest) {
    const url = new URL(request.url);
    const id = url.searchParams.get("id");
    if (!id) {
        return NextResponse.json(ApiResponse.fail(500, "invalid params"));
    }
    const res = await http.post<any>(API_TRANSACTION_HISTORY_BY_ID, {
        id:id
    });
    if (res.success) {
        return NextResponse.json(ApiResponse.success(res.message));
    } else {
        return NextResponse.json(ApiResponse.fail(500, res.message));
    }
}
