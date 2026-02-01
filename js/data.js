/**
 * 착한식당 - 샘플 데이터 및 API 연동 모듈
 *
 * 실제 운영 시에는 공공데이터포털 API를 사용합니다.
 * API 신청: https://www.data.go.kr/data/3045247/fileData.do
 */

// API 설정 (실제 사용 시 본인의 API 키로 교체)
const API_CONFIG = {
    // 공공데이터포털 API 엔드포인트 (예시)
    baseUrl: 'https://api.odcloud.kr/api/15045404/v1/uddi:e8d69ec8-e3ee-40be-8653-a8f1c6c46e14',
    serviceKey: 'YOUR_API_KEY_HERE', // 공공데이터포털에서 발급받은 API 키
    perPage: 100
};

// 샘플 데이터 (공공데이터포털 착한가격업소 데이터 형식 기반)
const SAMPLE_DATA = [
    {
        id: 1,
        name: "할머니손칼국수",
        category: "한식",
        region: "서울특별시",
        district: "종로구",
        address: "서울특별시 종로구 종로3가 112-5",
        phone: "02-763-1234",
        menus: [
            { name: "손칼국수", price: 7000 },
            { name: "수제비", price: 7000 },
            { name: "콩국수", price: 8000 }
        ],
        latitude: 37.5704,
        longitude: 126.9922
    },
    {
        id: 2,
        name: "시골밥상",
        category: "한식",
        region: "서울특별시",
        district: "마포구",
        address: "서울특별시 마포구 홍대입구역 2번출구 인근",
        phone: "02-332-5678",
        menus: [
            { name: "제육볶음정식", price: 8000 },
            { name: "된장찌개백반", price: 7000 },
            { name: "김치찌개백반", price: 7000 }
        ],
        latitude: 37.5573,
        longitude: 126.9249
    },
    {
        id: 3,
        name: "맛있는짜장",
        category: "중식",
        region: "인천광역시",
        district: "중구",
        address: "인천광역시 중구 차이나타운로 45",
        phone: "032-772-3456",
        menus: [
            { name: "짜장면", price: 5000 },
            { name: "짬뽕", price: 6000 },
            { name: "탕수육(소)", price: 12000 }
        ],
        latitude: 37.4750,
        longitude: 126.6178
    },
    {
        id: 4,
        name: "부산어묵",
        category: "분식",
        region: "부산광역시",
        district: "해운대구",
        address: "부산광역시 해운대구 해운대해변로 123",
        phone: "051-742-7890",
        menus: [
            { name: "어묵탕", price: 4000 },
            { name: "떡볶이", price: 4000 },
            { name: "순대", price: 5000 }
        ],
        latitude: 35.1586,
        longitude: 129.1604
    },
    {
        id: 5,
        name: "전주콩나물국밥",
        category: "한식",
        region: "전라북도",
        district: "전주시",
        address: "전라북도 전주시 완산구 경기전길 56",
        phone: "063-282-1234",
        menus: [
            { name: "콩나물국밥", price: 7000 },
            { name: "순두부백반", price: 7000 },
            { name: "비빔밥", price: 8000 }
        ],
        latitude: 35.8151,
        longitude: 127.1522
    },
    {
        id: 6,
        name: "제주흑돼지식당",
        category: "한식",
        region: "제주특별자치도",
        district: "제주시",
        address: "제주특별자치도 제주시 연동 312-15",
        phone: "064-746-5678",
        menus: [
            { name: "흑돼지구이(1인)", price: 12000 },
            { name: "돔베고기", price: 10000 },
            { name: "고기국수", price: 8000 }
        ],
        latitude: 33.4890,
        longitude: 126.4983
    },
    {
        id: 7,
        name: "대구막창집",
        category: "한식",
        region: "대구광역시",
        district: "중구",
        address: "대구광역시 중구 동성로 78",
        phone: "053-422-9012",
        menus: [
            { name: "막창구이", price: 13000 },
            { name: "곱창전골", price: 25000 },
            { name: "냉면", price: 7000 }
        ],
        latitude: 35.8691,
        longitude: 128.5969
    },
    {
        id: 8,
        name: "청량리감자탕",
        category: "한식",
        region: "서울특별시",
        district: "동대문구",
        address: "서울특별시 동대문구 왕산로 205",
        phone: "02-965-3456",
        menus: [
            { name: "감자탕(소)", price: 22000 },
            { name: "뼈해장국", price: 8000 },
            { name: "우거지탕", price: 8000 }
        ],
        latitude: 37.5809,
        longitude: 127.0471
    },
    {
        id: 9,
        name: "속초아바이순대",
        category: "분식",
        region: "강원도",
        district: "속초시",
        address: "강원도 속초시 아바이마을길 12",
        phone: "033-632-7890",
        menus: [
            { name: "아바이순대", price: 10000 },
            { name: "오징어순대", price: 12000 },
            { name: "모둠순대", price: 15000 }
        ],
        latitude: 38.2054,
        longitude: 128.5916
    },
    {
        id: 10,
        name: "경주황리단길카페",
        category: "카페",
        region: "경상북도",
        district: "경주시",
        address: "경상북도 경주시 포석로 일대",
        phone: "054-772-1234",
        menus: [
            { name: "아메리카노", price: 3500 },
            { name: "카페라떼", price: 4000 },
            { name: "수제케이크", price: 5500 }
        ],
        latitude: 35.8374,
        longitude: 129.2104
    },
    {
        id: 11,
        name: "수원왕갈비",
        category: "한식",
        region: "경기도",
        district: "수원시",
        address: "경기도 수원시 팔달구 화서문로 125",
        phone: "031-246-5678",
        menus: [
            { name: "왕갈비(1인)", price: 15000 },
            { name: "갈비탕", price: 10000 },
            { name: "냉면", price: 8000 }
        ],
        latitude: 37.2870,
        longitude: 127.0078
    },
    {
        id: 12,
        name: "광주떡갈비",
        category: "한식",
        region: "광주광역시",
        district: "동구",
        address: "광주광역시 동구 충장로 89",
        phone: "062-222-3456",
        menus: [
            { name: "떡갈비정식", price: 12000 },
            { name: "비빔밥", price: 8000 },
            { name: "육회비빔밥", price: 10000 }
        ],
        latitude: 35.1463,
        longitude: 126.9227
    },
    {
        id: 13,
        name: "춘천닭갈비",
        category: "한식",
        region: "강원도",
        district: "춘천시",
        address: "강원도 춘천시 명동길 45",
        phone: "033-252-7890",
        menus: [
            { name: "닭갈비(1인)", price: 11000 },
            { name: "막국수", price: 7000 },
            { name: "감자전", price: 8000 }
        ],
        latitude: 37.8813,
        longitude: 127.7300
    },
    {
        id: 14,
        name: "통영굴국밥",
        category: "한식",
        region: "경상남도",
        district: "통영시",
        address: "경상남도 통영시 강구안길 12",
        phone: "055-645-1234",
        menus: [
            { name: "굴국밥", price: 9000 },
            { name: "굴전", price: 12000 },
            { name: "해물뚝배기", price: 10000 }
        ],
        latitude: 34.8430,
        longitude: 128.4334
    },
    {
        id: 15,
        name: "안동찜닭",
        category: "한식",
        region: "경상북도",
        district: "안동시",
        address: "경상북도 안동시 번영길 33",
        phone: "054-821-5678",
        menus: [
            { name: "안동찜닭(중)", price: 25000 },
            { name: "간고등어구이", price: 10000 },
            { name: "헛제사밥", price: 9000 }
        ],
        latitude: 36.5684,
        longitude: 128.7294
    },
    {
        id: 16,
        name: "목포낙지골목",
        category: "한식",
        region: "전라남도",
        district: "목포시",
        address: "전라남도 목포시 영산로 56",
        phone: "061-242-9012",
        menus: [
            { name: "낙지볶음", price: 15000 },
            { name: "낙지탕탕이", price: 18000 },
            { name: "세발낙지", price: 20000 }
        ],
        latitude: 34.8118,
        longitude: 126.3922
    },
    {
        id: 17,
        name: "대전칼국수",
        category: "한식",
        region: "대전광역시",
        district: "중구",
        address: "대전광역시 중구 대종로 78",
        phone: "042-222-3456",
        menus: [
            { name: "칼국수", price: 6000 },
            { name: "만두", price: 5000 },
            { name: "수제비", price: 6000 }
        ],
        latitude: 36.3272,
        longitude: 127.4269
    },
    {
        id: 18,
        name: "울산언양불고기",
        category: "한식",
        region: "울산광역시",
        district: "울주군",
        address: "울산광역시 울주군 언양읍 언양로 123",
        phone: "052-262-7890",
        menus: [
            { name: "언양불고기", price: 13000 },
            { name: "불고기백반", price: 9000 },
            { name: "된장찌개", price: 7000 }
        ],
        latitude: 35.5639,
        longitude: 129.1181
    },
    {
        id: 19,
        name: "세종시골밥상",
        category: "한식",
        region: "세종특별자치시",
        district: "세종시",
        address: "세종특별자치시 한누리대로 89",
        phone: "044-862-1234",
        menus: [
            { name: "시골정식", price: 9000 },
            { name: "청국장", price: 8000 },
            { name: "보쌈정식", price: 12000 }
        ],
        latitude: 36.4800,
        longitude: 127.2890
    },
    {
        id: 20,
        name: "익산짬뽕",
        category: "중식",
        region: "전라북도",
        district: "익산시",
        address: "전라북도 익산시 중앙로 45",
        phone: "063-852-5678",
        menus: [
            { name: "짬뽕", price: 6000 },
            { name: "짜장면", price: 5000 },
            { name: "볶음밥", price: 6000 }
        ],
        latitude: 35.9482,
        longitude: 126.9575
    }
];

// 데이터 서비스 클래스
class DataService {
    constructor() {
        this.data = [];
        this.useApi = false; // true로 변경하면 실제 API 사용
    }

    // 데이터 로드
    async loadData() {
        if (this.useApi) {
            return await this.fetchFromApi();
        } else {
            // 샘플 데이터 사용 (API 시뮬레이션을 위한 지연)
            return new Promise((resolve) => {
                setTimeout(() => {
                    this.data = SAMPLE_DATA;
                    resolve(this.data);
                }, 500);
            });
        }
    }

    // 실제 API에서 데이터 가져오기
    async fetchFromApi() {
        try {
            const url = `${API_CONFIG.baseUrl}?serviceKey=${API_CONFIG.serviceKey}&page=1&perPage=${API_CONFIG.perPage}`;
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error('API 요청 실패');
            }

            const result = await response.json();
            this.data = this.transformApiData(result.data);
            return this.data;
        } catch (error) {
            console.error('API 호출 오류:', error);
            // API 실패 시 샘플 데이터로 폴백
            this.data = SAMPLE_DATA;
            return this.data;
        }
    }

    // API 응답 데이터를 앱 형식으로 변환
    transformApiData(apiData) {
        return apiData.map((item, index) => ({
            id: index + 1,
            name: item['업소명'] || item.name || '미정',
            category: item['업종'] || item.category || '기타',
            region: item['시도'] || item.region || '미정',
            district: item['시군구'] || item.district || '',
            address: item['소재지'] || item.address || '주소 미정',
            phone: item['전화번호'] || item.phone || '전화번호 없음',
            menus: this.parseMenus(item),
            latitude: item['위도'] || null,
            longitude: item['경도'] || null
        }));
    }

    // 메뉴 정보 파싱
    parseMenus(item) {
        const menus = [];
        // 착한가격메뉴1, 착한가격메뉴2 등의 필드 처리
        for (let i = 1; i <= 5; i++) {
            const menuName = item[`착한가격메뉴${i}`] || item[`menu${i}`];
            const menuPrice = item[`가격${i}`] || item[`price${i}`];
            if (menuName && menuName !== '') {
                menus.push({
                    name: menuName,
                    price: parseInt(menuPrice) || 0
                });
            }
        }
        return menus.length > 0 ? menus : [{ name: '메뉴 정보 없음', price: 0 }];
    }

    // 모든 데이터 반환
    getAllData() {
        return this.data;
    }

    // 지역 목록 반환
    getRegions() {
        const regions = [...new Set(this.data.map(item => item.region))];
        return regions.sort();
    }

    // 업종 목록 반환
    getCategories() {
        const categories = [...new Set(this.data.map(item => item.category))];
        return categories.sort();
    }

    // 검색 및 필터링
    search(query, region, category) {
        let results = this.data;

        // 검색어 필터
        if (query && query.trim() !== '') {
            const searchTerm = query.toLowerCase().trim();
            results = results.filter(item =>
                item.name.toLowerCase().includes(searchTerm) ||
                item.address.toLowerCase().includes(searchTerm) ||
                item.category.toLowerCase().includes(searchTerm) ||
                item.menus.some(menu => menu.name.toLowerCase().includes(searchTerm))
            );
        }

        // 지역 필터
        if (region && region !== '') {
            results = results.filter(item => item.region === region);
        }

        // 업종 필터
        if (category && category !== '') {
            results = results.filter(item => item.category === category);
        }

        return results;
    }

    // ID로 식당 찾기
    getById(id) {
        return this.data.find(item => item.id === id);
    }
}

// 전역 데이터 서비스 인스턴스
const dataService = new DataService();
