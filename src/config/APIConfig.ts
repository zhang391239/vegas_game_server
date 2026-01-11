import {env} from "@/lib/ENV";

const {BASE_API_URL} = env;
const API_STATUS_URL = `${BASE_API_URL}/status`;

const API_CREATE_TOKEN = `${BASE_API_URL}/auth/createtoken`;

const API_VENDOR_LIST = `${BASE_API_URL}/vendor/list`;

const API_GAME_LIST = `${BASE_API_URL}/game/list`;

const API_MINI_GAME_LIST = `${BASE_API_URL}/game/mini/list`;

const API_GAME_DETAIL = `${BASE_API_URL}/game/detail`;

const API_GAME_LAUNCH_URL = `${BASE_API_URL}/game/launch-url`;

const API_BETTING_HISTORY_BY_ID = `${BASE_API_URL}/betting/history/by-id`;

const API_TRANSACTION_HISTORY_BY_ID = `${BASE_API_URL}/transaction/history/by-id`;

const API_AGENT_BALANCE = `${BASE_API_URL}/agent/balance`;

const API_USER_CREATE = `${BASE_API_URL}/user/create`;

const API_USER_BALANCE = `${BASE_API_URL}/user/balance`;

const API_USER_DEPOSIT = `${BASE_API_URL}/user/deposit`;

const API_USER_WITHDRAW = `${BASE_API_URL}/user/withdraw`;

const API_USER_WITHDRAW_ALL = `${BASE_API_URL}/user/withdraw-all`;

const API_USER_BALANCE_HISTORY = `${BASE_API_URL}/user/balance-history`;

const API_GAME_SET_RTP = `${BASE_API_URL}/game/user/set-rtp`;

const API_GAME_GET_RTP = `${BASE_API_URL}/game/user/get-rtp`;

const API_GAME_RESET_RTP = `${BASE_API_URL}/game/user/reset-rtp`;

const API_GAME_BATCH_RTP = `${BASE_API_URL}/game/user/batch-rtp`;

const API_BETTING_HISTORY_BY_DATE = `${BASE_API_URL}/betting/history/by-date-v2`;

const API_BETTING_HISTORY_DETAIL = `${BASE_API_URL}/betting/history/detail`;

export {
    API_STATUS_URL,
    API_CREATE_TOKEN,
    API_VENDOR_LIST,
    API_GAME_LIST,
    API_MINI_GAME_LIST,
    API_GAME_DETAIL,
    API_GAME_LAUNCH_URL,
    API_BETTING_HISTORY_BY_ID,
    API_TRANSACTION_HISTORY_BY_ID,
    API_AGENT_BALANCE,
    API_USER_CREATE,
    API_USER_BALANCE,
    API_USER_DEPOSIT,
    API_USER_WITHDRAW,
    API_USER_WITHDRAW_ALL,
    API_USER_BALANCE_HISTORY,
    API_GAME_SET_RTP,
    API_GAME_GET_RTP,
    API_GAME_RESET_RTP,
    API_GAME_BATCH_RTP,
    API_BETTING_HISTORY_BY_DATE,
    API_BETTING_HISTORY_DETAIL,
}
