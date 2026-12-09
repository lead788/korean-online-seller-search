export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface SearchOnlineSellersInput {
	/** 상호명·대표자명·주소·업종을 통합 검색하는 키워드입니다. 예: `에이픽`, `강남구 커피` */
	keyword?: string;
	/** 회사명(상호) 일부 또는 전체로 검색합니다. */
	company_name?: string;
	/** 대표자명으로 검색합니다. */
	ceo_name?: string;
	/** 사업자등록번호 10자리(하이픈 포함 가능)로 검색합니다. 예: `123-45-67890` */
	biz_no?: string;
	/** 법인등록번호 13자리(하이픈 포함 가능)로 검색합니다. */
	corp_no?: string;
	/** 시·도 단위 지역으로 검색합니다. 예: `서울특별시`, `경기도` */
	sido?: string;
	/** 시·군·구 단위로 검색합니다. 예: `강남구`, `분당구` */
	sigungu?: string;
	/** 업종명 또는 18대 업종 분류명으로 검색합니다. 예: `소프트웨어`, `요식업` */
	industry?: string;
	/** 위치 반경 검색을 위한 위도,경도 좌표입니다. 예: `37.5665,126.9780` */
	near?: string;
	/** 검색 반경 km (기본 5, 최대 50)입니다. */
	radius?: number;
	/** 신규 창업 기간 조건입니다 (`today`, `7d`, `30d`, `90d`, `1y`). */
	fresh?: string;
	/** 근로자수 구간입니다 (`1-4`, `5-9`, `10-49`, `50-299`, `300+`). */
	employees?: string;
	/** 사업자상태입니다 (`active` 영업, `closed` 폐업, `suspended` 휴업). */
	status?: string;
	/** 정렬 기준입니다 (`relevance` 관련도, `score` 품질순, `fresh` 최신설립순, `revenue` 매출액순, `employees` 근로자순, `near` 거리순). */
	sort?: string;
	/** 페이지 번호(기본 1, 최대 1000)입니다. */
	page?: number;
	/** 한 페이지당 결과 개수(기본 10, 최대 100)입니다. */
	size?: number;
}
/** 온라인 셀러·쇼핑몰 사업자 검색 */
export function searchOnlineSellers(input: SearchOnlineSellersInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	searchOnlineSellers(input: SearchOnlineSellersInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof searchOnlineSellers;
export default main;
