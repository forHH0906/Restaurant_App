/**
 * 착한식당 - 메인 앱 로직
 */

class GoodRestaurantApp {
    constructor() {
        this.restaurants = [];
        this.filteredRestaurants = [];
        this.selectedRestaurant = null;

        // DOM 요소 참조
        this.elements = {
            searchInput: document.getElementById('searchInput'),
            searchBtn: document.getElementById('searchBtn'),
            regionFilter: document.getElementById('regionFilter'),
            categoryFilter: document.getElementById('categoryFilter'),
            resetFilter: document.getElementById('resetFilter'),
            restaurantGrid: document.getElementById('restaurantGrid'),
            loading: document.getElementById('loading'),
            noResults: document.getElementById('noResults'),
            totalCount: document.getElementById('totalCount'),
            filteredCount: document.getElementById('filteredCount'),
            regionCount: document.getElementById('regionCount'),
            modal: document.getElementById('detailModal'),
            modalClose: document.getElementById('modalClose'),
            modalTitle: document.getElementById('modalTitle'),
            modalCategory: document.getElementById('modalCategory'),
            modalAddress: document.getElementById('modalAddress'),
            modalPhone: document.getElementById('modalPhone'),
            modalRegion: document.getElementById('modalRegion'),
            modalMenuList: document.getElementById('modalMenuList'),
            btnMap: document.getElementById('btnMap')
        };

        this.init();
    }

    // 앱 초기화
    async init() {
        this.showLoading(true);
        this.bindEvents();

        try {
            // 데이터 로드
            this.restaurants = await dataService.loadData();
            this.filteredRestaurants = [...this.restaurants];

            // 필터 옵션 초기화
            this.initFilters();

            // 통계 업데이트
            this.updateStats();

            // 식당 목록 렌더링
            this.renderRestaurants();
        } catch (error) {
            console.error('초기화 오류:', error);
            this.showError('데이터를 불러오는 중 오류가 발생했습니다.');
        } finally {
            this.showLoading(false);
        }
    }

    // 이벤트 바인딩
    bindEvents() {
        // 검색
        this.elements.searchBtn.addEventListener('click', () => this.performSearch());
        this.elements.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.performSearch();
        });

        // 실시간 검색 (디바운스 적용)
        let searchTimeout;
        this.elements.searchInput.addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => this.performSearch(), 300);
        });

        // 필터
        this.elements.regionFilter.addEventListener('change', () => this.performSearch());
        this.elements.categoryFilter.addEventListener('change', () => this.performSearch());
        this.elements.resetFilter.addEventListener('click', () => this.resetFilters());

        // 모달
        this.elements.modalClose.addEventListener('click', () => this.closeModal());
        this.elements.modal.addEventListener('click', (e) => {
            if (e.target === this.elements.modal) this.closeModal();
        });

        // ESC 키로 모달 닫기
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeModal();
        });

        // 지도 버튼
        this.elements.btnMap.addEventListener('click', () => this.openMap());
    }

    // 필터 초기화
    initFilters() {
        const regions = dataService.getRegions();
        const categories = dataService.getCategories();

        // 지역 필터 옵션
        regions.forEach(region => {
            const option = document.createElement('option');
            option.value = region;
            option.textContent = region;
            this.elements.regionFilter.appendChild(option);
        });

        // 업종 필터 옵션
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            this.elements.categoryFilter.appendChild(option);
        });
    }

    // 검색 수행
    performSearch() {
        const query = this.elements.searchInput.value;
        const region = this.elements.regionFilter.value;
        const category = this.elements.categoryFilter.value;

        this.filteredRestaurants = dataService.search(query, region, category);
        this.updateStats();
        this.renderRestaurants();
    }

    // 필터 초기화
    resetFilters() {
        this.elements.searchInput.value = '';
        this.elements.regionFilter.value = '';
        this.elements.categoryFilter.value = '';
        this.filteredRestaurants = [...this.restaurants];
        this.updateStats();
        this.renderRestaurants();
    }

    // 통계 업데이트
    updateStats() {
        this.elements.totalCount.textContent = this.restaurants.length.toLocaleString();
        this.elements.filteredCount.textContent = this.filteredRestaurants.length.toLocaleString();
        this.elements.regionCount.textContent = dataService.getRegions().length;
    }

    // 식당 목록 렌더링
    renderRestaurants() {
        const grid = this.elements.restaurantGrid;
        grid.innerHTML = '';

        if (this.filteredRestaurants.length === 0) {
            this.elements.noResults.style.display = 'block';
            return;
        }

        this.elements.noResults.style.display = 'none';

        this.filteredRestaurants.forEach((restaurant, index) => {
            const card = this.createRestaurantCard(restaurant, index);
            grid.appendChild(card);
        });
    }

    // 식당 카드 생성
    createRestaurantCard(restaurant, index) {
        const card = document.createElement('div');
        card.className = 'restaurant-card';
        card.style.animationDelay = `${index * 0.05}s`;

        // 메뉴 HTML 생성 (최대 3개)
        const menuHtml = restaurant.menus.slice(0, 3).map(menu => `
            <div class="menu-item">
                <span class="menu-name">${this.escapeHtml(menu.name)}</span>
                <span class="menu-price">${menu.price > 0 ? menu.price.toLocaleString() + '원' : '-'}</span>
            </div>
        `).join('');

        card.innerHTML = `
            <div class="card-header">
                <h3 class="restaurant-name">${this.escapeHtml(restaurant.name)}</h3>
                <span class="restaurant-category">${this.escapeHtml(restaurant.category)}</span>
            </div>
            <div class="restaurant-address">
                <span class="icon">📍</span>
                <span>${this.escapeHtml(restaurant.address)}</span>
            </div>
            <div class="restaurant-menu">
                <div class="menu-title">착한가격 메뉴</div>
                ${menuHtml}
            </div>
            <div class="restaurant-phone">
                <span class="icon">📞</span>
                <span>${this.escapeHtml(restaurant.phone)}</span>
            </div>
        `;

        card.addEventListener('click', () => this.openModal(restaurant));

        return card;
    }

    // 모달 열기
    openModal(restaurant) {
        this.selectedRestaurant = restaurant;

        this.elements.modalTitle.textContent = restaurant.name;
        this.elements.modalCategory.textContent = restaurant.category;
        this.elements.modalAddress.textContent = restaurant.address;
        this.elements.modalPhone.textContent = restaurant.phone;
        this.elements.modalRegion.textContent = `${restaurant.region} ${restaurant.district}`;

        // 메뉴 목록
        const menuHtml = restaurant.menus.map(menu => `
            <div class="menu-item">
                <span class="menu-name">${this.escapeHtml(menu.name)}</span>
                <span class="menu-price">${menu.price > 0 ? menu.price.toLocaleString() + '원' : '-'}</span>
            </div>
        `).join('');
        this.elements.modalMenuList.innerHTML = menuHtml;

        this.elements.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // 모달 닫기
    closeModal() {
        this.elements.modal.classList.remove('active');
        document.body.style.overflow = '';
        this.selectedRestaurant = null;
    }

    // 지도 열기
    openMap() {
        if (!this.selectedRestaurant) return;

        const { name, address, latitude, longitude } = this.selectedRestaurant;

        // 네이버 지도 URL (좌표가 있으면 좌표 사용, 없으면 주소 검색)
        let mapUrl;
        if (latitude && longitude) {
            mapUrl = `https://map.naver.com/v5/search/${encodeURIComponent(address)}?c=${longitude},${latitude},15,0,0,0,dh`;
        } else {
            mapUrl = `https://map.naver.com/v5/search/${encodeURIComponent(name + ' ' + address)}`;
        }

        window.open(mapUrl, '_blank');
    }

    // 로딩 표시
    showLoading(show) {
        this.elements.loading.style.display = show ? 'flex' : 'none';
    }

    // 에러 표시
    showError(message) {
        const grid = this.elements.restaurantGrid;
        grid.innerHTML = `
            <div class="no-results">
                <span class="no-results-icon">⚠️</span>
                <p>${this.escapeHtml(message)}</p>
            </div>
        `;
    }

    // HTML 이스케이프 (XSS 방지)
    escapeHtml(text) {
        if (typeof text !== 'string') return text;
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// 앱 시작
document.addEventListener('DOMContentLoaded', () => {
    window.app = new GoodRestaurantApp();
});
