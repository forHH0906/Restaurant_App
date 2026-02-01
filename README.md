# 착한식당 앱

공공데이터포털의 착한가격업소 데이터를 활용한 착한식당 검색 웹 앱입니다.

## 기능

- **식당 검색**: 식당명, 메뉴, 지역으로 검색
- **필터링**: 지역별, 업종별 필터
- **상세 정보**: 식당 정보 및 착한가격 메뉴 확인
- **지도 연동**: 네이버 지도에서 위치 확인
- **반응형 디자인**: 모바일, 태블릿, PC 지원

## 프로젝트 구조

```
Restaurant_App/
├── index.html          # 메인 HTML 페이지
├── css/
│   └── style.css       # 스타일시트
├── js/
│   ├── data.js         # 데이터 서비스 및 샘플 데이터
│   └── app.js          # 메인 앱 로직
└── README.md           # 프로젝트 문서
```

## 실행 방법

### 간단 실행

`index.html` 파일을 브라우저에서 직접 열어 실행할 수 있습니다.

### 로컬 서버 실행

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve .

# PHP
php -S localhost:8000
```

이후 브라우저에서 `http://localhost:8000` 접속

## 공공데이터 API 연동

실제 데이터를 사용하려면 공공데이터포털에서 API 키를 발급받아 연동할 수 있습니다.

### API 신청

1. [공공데이터포털](https://www.data.go.kr) 회원가입
2. [행정안전부_착한가격업소 현황](https://www.data.go.kr/data/3045247/fileData.do) 페이지에서 활용 신청
3. 발급받은 API 키를 `js/data.js`의 `API_CONFIG.serviceKey`에 입력

### API 활성화

`js/data.js` 파일에서:

```javascript
// DataService 클래스 내
this.useApi = true; // false를 true로 변경
```

## 데이터 출처

- [공공데이터포털 - 행정안전부 착한가격업소 현황](https://www.data.go.kr/data/3045247/fileData.do)

## 기술 스택

- HTML5
- CSS3 (CSS Variables, Flexbox, Grid)
- JavaScript (ES6+, Fetch API)
- Google Fonts (Noto Sans KR)

## 라이선스

MIT License
