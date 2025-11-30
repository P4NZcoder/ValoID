// ============================================
// VALO MARKET - JavaScript Application
// Complete Marketplace Logic
// ============================================

// ==========================================
// DATA STORE (Simulated Database)
// ==========================================
const DataStore = {
    users: [
        { id: 1, username: 'ProGamer99', phone: '0812345678', type: 'seller', coins: 15000, membership: 'gold', rating: 4.8, totalSales: 45 },
        { id: 2, username: 'ValoFan', phone: '0898765432', type: 'buyer', coins: 2500, membership: null, rating: 0, totalSales: 0 },
        { id: 3, username: 'SkinCollector', phone: '0867891234', type: 'both', coins: 8500, membership: 'silver', rating: 4.5, totalSales: 23 }
    ],
    
    listings: [
        {
            id: 1,
            sellerId: 1,
            title: 'Radiant Account - 150+ Skins รวม Elderflame Set',
            price: 12500,
            rank: 'radiant',
            peakRank: 'radiant',
            skins: 156,
            featuredSkins: 'Elderflame Vandal, Prime Phantom, Reaver Operator, Champions Bundle 2022',
            highlights: 'มี Battle Pass ครบทุก Season, Gun Buddy หายาก, ไม่เคยโดน Ban',
            images: ['https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400'],
            status: 'approved',
            type: 'market',
            loginId: 'radiant_pro@email.com',
            loginPassword: '********',
            createdAt: new Date('2024-01-15'),
            badge: 'featured'
        },
        {
            id: 2,
            sellerId: 1,
            title: 'Immortal 3 Account - Skin Collection สุดหรู',
            price: 8900,
            rank: 'immortal',
            peakRank: 'radiant',
            skins: 89,
            featuredSkins: 'Protocol Phantom, Ion Operator, Glitchpop Set',
            highlights: 'Peak Radiant #500, มี Agent ครบ, Buddy Collection',
            images: ['https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400'],
            status: 'approved',
            type: 'market',
            loginId: 'immortal_king@email.com',
            loginPassword: '********',
            createdAt: new Date('2024-01-18'),
            badge: 'hot'
        },
        {
            id: 3,
            sellerId: 3,
            title: 'Diamond 2 Account - Perfect for Ranking Up',
            price: 3500,
            rank: 'diamond',
            peakRank: 'ascendant',
            skins: 45,
            featuredSkins: 'Prime Vandal, Oni Phantom, RGX Operator',
            highlights: 'Clean account, No bans, Fresh MMR',
            images: ['https://images.unsplash.com/photo-1552820728-8b83bb6b2b0e?w=400'],
            status: 'approved',
            type: 'market',
            loginId: 'diamond_acc@email.com',
            loginPassword: '********',
            createdAt: new Date('2024-01-20'),
            badge: 'new'
        },
        {
            id: 4,
            sellerId: 3,
            title: 'Ascendant 1 - Skin Value มากกว่า 20,000 บาท',
            price: 5500,
            rank: 'ascendant',
            peakRank: 'immortal',
            skins: 78,
            featuredSkins: 'Champions 2021, Sentinels of Light, Spectrum',
            highlights: 'Skin value สูง, Agent ครบ, Competitive Ready',
            images: ['https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=400'],
            status: 'approved',
            type: 'market',
            loginId: 'ascendant_pro@email.com',
            loginPassword: '********',
            createdAt: new Date('2024-01-22'),
            badge: null
        },
        {
            id: 5,
            sellerId: 1,
            title: 'Platinum 3 Smurf - Clean History',
            price: 1800,
            rank: 'platinum',
            peakRank: 'diamond',
            skins: 25,
            featuredSkins: 'Prime Classic, Spectre, Judge',
            highlights: 'Perfect smurf account, No history',
            images: ['https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400'],
            status: 'approved',
            type: 'market',
            loginId: 'plat_smurf@email.com',
            loginPassword: '********',
            createdAt: new Date('2024-01-25'),
            badge: null
        },
        {
            id: 6,
            sellerId: 3,
            title: 'Gold 3 Starter Account - Budget Friendly',
            price: 800,
            rank: 'gold',
            peakRank: 'platinum',
            skins: 12,
            featuredSkins: 'Reaver Sheriff, Ion Classic',
            highlights: 'Great starter account, Clean record',
            images: ['https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400'],
            status: 'approved',
            type: 'market',
            loginId: 'gold_start@email.com',
            loginPassword: '********',
            createdAt: new Date('2024-01-28'),
            badge: 'new'
        }
    ],
    
    pendingListings: [
        {
            id: 101,
            sellerId: 2,
            title: 'Silver Account - Budget Option',
            price: 500,
            rank: 'silver',
            peakRank: 'gold',
            skins: 5,
            featuredSkins: 'Default skins only',
            highlights: 'Cheap account for new players',
            images: [],
            status: 'pending',
            type: 'instant',
            loginId: 'silver_acc@email.com',
            loginPassword: 'test123',
            createdAt: new Date()
        }
    ],
    
    purchases: [
        { id: 1, buyerId: 2, listingId: 5, status: 'completed', insurance: 3, createdAt: new Date('2024-01-26') }
    ],
    
    withdrawals: [
        { id: 1, userId: 1, amount: 5000, method: 'bank', status: 'pending', createdAt: new Date() }
    ],
    
    disputes: [
        { id: 1, purchaseId: 1, buyerId: 2, reason: 'Password changed', status: 'open', createdAt: new Date() }
    ],
    
    reviews: [
        { id: 1, sellerId: 1, buyerId: 2, rating: 5, comment: 'ส่งไอดีไว มาก! สกินครบตามที่บอก', createdAt: new Date('2024-01-27') }
    ]
};

// ==========================================
// STATE MANAGEMENT
// ==========================================
let currentUser = null;
let isAdmin = false;
let selectedInsurance = 3; // Default free 3 days
let currentListing = null;

// Admin password (in real app, this would be server-side)
const ADMIN_PASSWORD = 'admin123';

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupOTPInputs();
    animateStats();
});

function initializeApp() {
    renderListings();
    updateUI();
}

// ==========================================
// NAVIGATION
// ==========================================
function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(`page-${pageName}`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        }
    });
    
    // Load page-specific content
    if (pageName === 'marketplace') {
        renderListings();
    } else if (pageName === 'dashboard' && currentUser) {
        renderDashboard();
    } else if (pageName === 'admin' && isAdmin) {
        renderAdminPanel();
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// AUTHENTICATION
// ==========================================
function showAuthModal() {
    document.getElementById('authModal').classList.add('active');
}

function closeAuthModal() {
    document.getElementById('authModal').classList.remove('active');
    resetAuthForms();
}

function switchAuthTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(tab + 'Form').classList.add('active');
}

function handleLogin() {
    const phone = document.getElementById('loginPhone').value;
    const otpGroup = document.getElementById('loginOtpGroup');
    const btn = document.getElementById('loginBtn');
    
    if (otpGroup.style.display === 'none') {
        // Send OTP
        if (phone.length !== 10) {
            showToast('กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง', 'error');
            return;
        }
        
        otpGroup.style.display = 'block';
        btn.querySelector('span').textContent = 'ยืนยัน OTP';
        showToast('ส่ง OTP ไปยัง ' + phone + ' แล้ว', 'success');
    } else {
        // Verify OTP
        const otpInputs = otpGroup.querySelectorAll('.otp-input');
        const otp = Array.from(otpInputs).map(i => i.value).join('');
        
        if (otp.length !== 6) {
            showToast('กรุณากรอก OTP ให้ครบ 6 หลัก', 'error');
            return;
        }
        
        // Find or create user
        let user = DataStore.users.find(u => u.phone === phone);
        if (!user) {
            showToast('ไม่พบบัญชีผู้ใช้ กรุณาสมัครสมาชิก', 'error');
            return;
        }
        
        currentUser = user;
        closeAuthModal();
        updateUI();
        showToast('เข้าสู่ระบบสำเร็จ! ยินดีต้อนรับ ' + user.username, 'success');
    }
}

function handleRegister() {
    const username = document.getElementById('regUsername').value;
    const phone = document.getElementById('regPhone').value;
    const userType = document.querySelector('input[name="userType"]:checked').value;
    const otpGroup = document.getElementById('regOtpGroup');
    const btn = document.getElementById('regBtn');
    
    if (otpGroup.style.display === 'none') {
        // Validate
        if (!username || username.length < 3) {
            showToast('ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร', 'error');
            return;
        }
        if (phone.length !== 10) {
            showToast('กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง', 'error');
            return;
        }
        
        // Check existing
        if (DataStore.users.find(u => u.phone === phone)) {
            showToast('เบอร์โทรศัพท์นี้ถูกใช้งานแล้ว', 'error');
            return;
        }
        
        otpGroup.style.display = 'block';
        btn.querySelector('span').textContent = 'ยืนยันและสมัคร';
        showToast('ส่ง OTP ไปยัง ' + phone + ' แล้ว', 'success');
    } else {
        // Verify and create
        const otpInputs = otpGroup.querySelectorAll('.otp-input');
        const otp = Array.from(otpInputs).map(i => i.value).join('');
        
        if (otp.length !== 6) {
            showToast('กรุณากรอก OTP ให้ครบ 6 หลัก', 'error');
            return;
        }
        
        // Create user
        const newUser = {
            id: DataStore.users.length + 1,
            username: username,
            phone: phone,
            type: userType,
            coins: 0,
            membership: null,
            rating: 0,
            totalSales: 0
        };
        
        DataStore.users.push(newUser);
        currentUser = newUser;
        closeAuthModal();
        updateUI();
        showToast('สมัครสมาชิกสำเร็จ! ยินดีต้อนรับ ' + username, 'success');
    }
}

function logout() {
    currentUser = null;
    updateUI();
    showPage('home');
    showToast('ออกจากระบบแล้ว', 'info');
}

function resetAuthForms() {
    document.getElementById('loginPhone').value = '';
    document.getElementById('regUsername').value = '';
    document.getElementById('regPhone').value = '';
    document.getElementById('loginOtpGroup').style.display = 'none';
    document.getElementById('regOtpGroup').style.display = 'none';
    document.getElementById('loginBtn').querySelector('span').textContent = 'ส่ง OTP';
    document.getElementById('regBtn').querySelector('span').textContent = 'สมัครสมาชิก';
    
    document.querySelectorAll('.otp-input').forEach(i => i.value = '');
}

// ==========================================
// ADMIN AUTHENTICATION
// ==========================================
function showAdminLoginModal() {
    document.getElementById('adminLoginModal').classList.add('active');
}

function closeAdminLoginModal() {
    document.getElementById('adminLoginModal').classList.remove('active');
    document.getElementById('adminCode').value = '';
}

function loginAdmin() {
    const code = document.getElementById('adminCode').value;
    
    if (code === ADMIN_PASSWORD) {
        isAdmin = true;
        closeAdminLoginModal();
        showPage('admin');
        renderAdminPanel();
        showToast('เข้าสู่ระบบแอดมินสำเร็จ', 'success');
    } else {
        showToast('รหัสแอดมินไม่ถูกต้อง', 'error');
    }
}

function logoutAdmin() {
    isAdmin = false;
    showPage('home');
    showToast('ออกจากระบบแอดมินแล้ว', 'info');
}

// ==========================================
// USER INTERFACE UPDATES
// ==========================================
function updateUI() {
    const authBtn = document.getElementById('authBtn');
    const userMenu = document.getElementById('userMenu');
    const coinsDisplay = document.getElementById('coinsDisplay');
    
    if (currentUser) {
        authBtn.style.display = 'none';
        userMenu.style.display = 'block';
        coinsDisplay.style.display = 'flex';
        
        document.getElementById('userName').textContent = currentUser.username;
        document.getElementById('userCoins').textContent = currentUser.coins.toLocaleString();
    } else {
        authBtn.style.display = 'flex';
        userMenu.style.display = 'none';
        coinsDisplay.style.display = 'none';
    }
}

function toggleUserDropdown() {
    document.getElementById('userDropdown').classList.toggle('active');
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('userDropdown');
    const userAvatar = document.querySelector('.user-avatar');
    
    if (dropdown && !dropdown.contains(e.target) && !userAvatar.contains(e.target)) {
        dropdown.classList.remove('active');
    }
});

// ==========================================
// MARKETPLACE / LISTINGS
// ==========================================
function renderListings() {
    const grid = document.getElementById('listingsGrid');
    if (!grid) return;
    
    const approvedListings = DataStore.listings.filter(l => l.status === 'approved');
    
    grid.innerHTML = approvedListings.map(listing => {
        const seller = DataStore.users.find(u => u.id === listing.sellerId);
        return `
            <div class="listing-card" onclick="viewListing(${listing.id})">
                <div class="listing-image">
                    <img src="${listing.images[0] || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400'}" alt="${listing.title}">
                    ${listing.badge ? `<span class="listing-badge ${listing.badge}">${getBadgeText(listing.badge)}</span>` : ''}
                    <span class="listing-rank ${listing.rank}">${formatRank(listing.rank)}</span>
                </div>
                <div class="listing-content">
                    <h3 class="listing-title">${listing.title}</h3>
                    <div class="listing-meta">
                        <span><i class="fas fa-palette"></i> ${listing.skins} Skins</span>
                        <span><i class="fas fa-trophy"></i> Peak: ${formatRank(listing.peakRank)}</span>
                    </div>
                    <div class="listing-footer">
                        <span class="listing-price">฿${listing.price.toLocaleString()}</span>
                        <span class="listing-seller">
                            <span class="seller-badge ${seller?.membership || 'bronze'}"></span>
                            ${seller?.username || 'Unknown'}
                        </span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function filterListings() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const priceFilter = document.getElementById('filterPrice').value;
    const rankFilter = document.getElementById('filterRank').value;
    const skinsFilter = document.getElementById('filterSkins').value;
    
    let filtered = DataStore.listings.filter(l => l.status === 'approved');
    
    // Search filter
    if (search) {
        filtered = filtered.filter(l => 
            l.title.toLowerCase().includes(search) ||
            l.featuredSkins.toLowerCase().includes(search) ||
            l.highlights.toLowerCase().includes(search)
        );
    }
    
    // Price filter
    if (priceFilter) {
        const [min, max] = priceFilter.split('-');
        if (max === '+') {
            filtered = filtered.filter(l => l.price >= parseInt(min));
        } else {
            filtered = filtered.filter(l => l.price >= parseInt(min) && l.price <= parseInt(max));
        }
    }
    
    // Rank filter
    if (rankFilter) {
        filtered = filtered.filter(l => l.rank === rankFilter);
    }
    
    // Skins filter
    if (skinsFilter) {
        const [min, max] = skinsFilter.split('-');
        if (max === '+') {
            filtered = filtered.filter(l => l.skins >= parseInt(min));
        } else {
            filtered = filtered.filter(l => l.skins >= parseInt(min) && l.skins <= parseInt(max));
        }
    }
    
    renderFilteredListings(filtered);
}

function renderFilteredListings(listings) {
    const grid = document.getElementById('listingsGrid');
    
    if (listings.length === 0) {
        grid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-search"></i>
                <p>ไม่พบไอดีที่ตรงกับเงื่อนไข</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = listings.map(listing => {
        const seller = DataStore.users.find(u => u.id === listing.sellerId);
        return `
            <div class="listing-card" onclick="viewListing(${listing.id})">
                <div class="listing-image">
                    <img src="${listing.images[0] || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400'}" alt="${listing.title}">
                    ${listing.badge ? `<span class="listing-badge ${listing.badge}">${getBadgeText(listing.badge)}</span>` : ''}
                    <span class="listing-rank ${listing.rank}">${formatRank(listing.rank)}</span>
                </div>
                <div class="listing-content">
                    <h3 class="listing-title">${listing.title}</h3>
                    <div class="listing-meta">
                        <span><i class="fas fa-palette"></i> ${listing.skins} Skins</span>
                        <span><i class="fas fa-trophy"></i> Peak: ${formatRank(listing.peakRank)}</span>
                    </div>
                    <div class="listing-footer">
                        <span class="listing-price">฿${listing.price.toLocaleString()}</span>
                        <span class="listing-seller">
                            <span class="seller-badge ${seller?.membership || 'bronze'}"></span>
                            ${seller?.username || 'Unknown'}
                        </span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('filterPrice').value = '';
    document.getElementById('filterRank').value = '';
    document.getElementById('filterSkins').value = '';
    renderListings();
}

function viewListing(id) {
    const listing = DataStore.listings.find(l => l.id === id);
    if (!listing) return;
    
    currentListing = listing;
    const seller = DataStore.users.find(u => u.id === listing.sellerId);
    
    const container = document.getElementById('listingDetailContent');
    container.innerHTML = `
        <div class="detail-header">
            <div class="detail-images">
                <div class="main-image">
                    <img src="${listing.images[0] || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400'}" alt="${listing.title}" id="mainImage">
                </div>
                <div class="thumbnail-images">
                    ${listing.images.map((img, i) => `
                        <div class="thumbnail ${i === 0 ? 'active' : ''}" onclick="changeMainImage('${img}', this)">
                            <img src="${img}" alt="Thumbnail ${i + 1}">
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="detail-info">
                <h1 class="detail-title">${listing.title}</h1>
                <span class="detail-rank listing-rank ${listing.rank}">${formatRank(listing.rank)}</span>
                <div class="detail-price">฿${listing.price.toLocaleString()}</div>
                <div class="detail-meta">
                    <div class="meta-item">
                        <i class="fas fa-palette"></i>
                        <span>Skins</span>
                        <strong>${listing.skins}</strong>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-trophy"></i>
                        <span>Peak Rank</span>
                        <strong>${formatRank(listing.peakRank)}</strong>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-calendar"></i>
                        <span>ลงขาย</span>
                        <strong>${formatDate(listing.createdAt)}</strong>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-shield-alt"></i>
                        <span>ประกัน</span>
                        <strong>ฟรี 3 วัน</strong>
                    </div>
                </div>
                <div class="detail-actions">
                    <button class="btn-primary btn-large" onclick="openPurchaseModal(${listing.id})">
                        <i class="fas fa-shopping-cart"></i> ซื้อเลย
                    </button>
                    <button class="btn-secondary btn-large">
                        <i class="fas fa-heart"></i> บันทึก
                    </button>
                </div>
            </div>
        </div>
        
        <div class="detail-section">
            <h3><i class="fas fa-star"></i> Skins เด่นๆ ที่มี</h3>
            <p>${listing.featuredSkins}</p>
        </div>
        
        <div class="detail-section">
            <h3><i class="fas fa-lightbulb"></i> จุดเด่นของไอดี</h3>
            <p>${listing.highlights}</p>
        </div>
        
        <div class="detail-section">
            <h3><i class="fas fa-user"></i> ข้อมูลผู้ขาย</h3>
            <div class="seller-info">
                <div class="seller-avatar">
                    <i class="fas fa-user-circle"></i>
                </div>
                <div class="seller-details">
                    <h4>
                        ${seller?.username || 'Unknown'}
                        <span class="seller-badge-icon ${seller?.membership || 'bronze'}"></span>
                    </h4>
                    <div class="seller-stats">
                        <span><i class="fas fa-star"></i> ${seller?.rating || 0} คะแนน</span>
                        <span><i class="fas fa-shopping-bag"></i> ${seller?.totalSales || 0} ขายแล้ว</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    showPage('listing-detail');
}

function changeMainImage(src, thumbnail) {
    document.getElementById('mainImage').src = src;
    document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
    thumbnail.classList.add('active');
}

// ==========================================
// SELL LISTING
// ==========================================
function selectSellOption(type) {
    document.querySelectorAll('.sell-option').forEach(opt => opt.classList.remove('selected'));
    event.target.closest('.sell-option').classList.add('selected');
    document.getElementById('sellType').value = type;
}

function previewImages(event) {
    const files = event.target.files;
    const preview = document.getElementById('imagePreviews');
    preview.innerHTML = '';
    
    Array.from(files).slice(0, 5).forEach((file, index) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            preview.innerHTML += `
                <div class="preview-item">
                    <img src="${e.target.result}" alt="Preview ${index + 1}">
                    <button class="remove-btn" onclick="removePreview(this)">×</button>
                </div>
            `;
        };
        reader.readAsDataURL(file);
    });
}

function removePreview(btn) {
    btn.parentElement.remove();
}

function submitListing(event) {
    event.preventDefault();
    
    if (!currentUser) {
        showToast('กรุณาเข้าสู่ระบบก่อนลงขาย', 'error');
        showAuthModal();
        return;
    }
    
    if (currentUser.type === 'buyer') {
        showToast('บัญชีผู้ซื้อไม่สามารถลงขายได้', 'error');
        return;
    }
    
    const listing = {
        id: DataStore.pendingListings.length + 100,
        sellerId: currentUser.id,
        title: `${formatRank(document.getElementById('listingRank').value)} Account - ${document.getElementById('listingSkins').value} Skins`,
        price: parseInt(document.getElementById('listingPrice').value),
        rank: document.getElementById('listingRank').value,
        peakRank: document.getElementById('listingPeakRank').value || document.getElementById('listingRank').value,
        skins: parseInt(document.getElementById('listingSkins').value),
        featuredSkins: document.getElementById('listingFeaturedSkins').value,
        highlights: document.getElementById('listingHighlights').value,
        images: [],
        status: 'pending',
        type: document.getElementById('sellType').value,
        loginId: document.getElementById('loginId').value,
        loginPassword: document.getElementById('loginPassword').value,
        createdAt: new Date()
    };
    
    DataStore.pendingListings.push(listing);
    
    showToast('ส่งข้อมูลสำเร็จ! รอแอดมินตรวจสอบ', 'success');
    document.getElementById('sellForm').reset();
    document.getElementById('imagePreviews').innerHTML = '';
}

// ==========================================
// PURCHASE FLOW
// ==========================================
function openPurchaseModal(listingId) {
    if (!currentUser) {
        showToast('กรุณาเข้าสู่ระบบก่อนซื้อ', 'error');
        showAuthModal();
        return;
    }
    
    const listing = DataStore.listings.find(l => l.id === listingId);
    if (!listing) return;
    
    currentListing = listing;
    selectedInsurance = 3; // Reset to free 3 days
    
    const isFirstPurchase = !DataStore.purchases.find(p => p.buyerId === currentUser.id);
    
    const content = document.getElementById('purchaseContent');
    content.innerHTML = `
        <div class="purchase-header">
            <h2>ยืนยันการซื้อ</h2>
            <p>${listing.title}</p>
        </div>
        
        <div class="purchase-summary">
            <div class="summary-row">
                <span>ราคาไอดี</span>
                <span>฿${listing.price.toLocaleString()}</span>
            </div>
            <div class="summary-row">
                <span>ค่าประกัน (<span id="insuranceDays">3</span> วัน)</span>
                <span id="insurancePrice">ฟรี</span>
            </div>
            <div class="summary-row total">
                <span>รวมทั้งหมด</span>
                <span id="totalPrice">฿${listing.price.toLocaleString()}</span>
            </div>
        </div>
        
        <div class="insurance-options">
            <h4><i class="fas fa-shield-alt"></i> เลือกประกันไอดี</h4>
            <div class="insurance-grid">
                <div class="insurance-option selected ${isFirstPurchase ? 'free' : ''}" onclick="selectInsurance(3, ${isFirstPurchase ? 0 : 50}, this)">
                    <div class="insurance-days">3 วัน</div>
                    <div class="insurance-price">${isFirstPurchase ? 'ฟรี!' : '฿50'}</div>
                </div>
                <div class="insurance-option" onclick="selectInsurance(7, 100, this)">
                    <div class="insurance-days">7 วัน</div>
                    <div class="insurance-price">฿100</div>
                </div>
                <div class="insurance-option" onclick="selectInsurance(30, 300, this)">
                    <div class="insurance-days">30 วัน</div>
                    <div class="insurance-price">฿300</div>
                </div>
                <div class="insurance-option" onclick="selectInsurance(60, 500, this)">
                    <div class="insurance-days">60 วัน</div>
                    <div class="insurance-price">฿500</div>
                </div>
            </div>
        </div>
        
        <button class="btn-primary btn-large" style="width: 100%;" onclick="confirmPurchase()">
            <i class="fas fa-lock"></i> ชำระเงินผ่าน Escrow
        </button>
        
        <p style="text-align: center; color: var(--text-muted); font-size: 13px; margin-top: 16px;">
            <i class="fas fa-shield-alt"></i> เงินจะถูกเก็บไว้อย่างปลอดภัยจนกว่าคุณจะยืนยันรับสินค้า
        </p>
    `;
    
    document.getElementById('purchaseModal').classList.add('active');
}

function closePurchaseModal() {
    document.getElementById('purchaseModal').classList.remove('active');
}

function selectInsurance(days, price, element) {
    document.querySelectorAll('.insurance-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
    
    selectedInsurance = days;
    
    document.getElementById('insuranceDays').textContent = days;
    document.getElementById('insurancePrice').textContent = price === 0 ? 'ฟรี' : `฿${price}`;
    
    const total = currentListing.price + price;
    document.getElementById('totalPrice').textContent = `฿${total.toLocaleString()}`;
}

function confirmPurchase() {
    // Simulate payment
    showToast('กำลังดำเนินการชำระเงิน...', 'info');
    
    setTimeout(() => {
        const purchase = {
            id: DataStore.purchases.length + 1,
            buyerId: currentUser.id,
            listingId: currentListing.id,
            status: 'pending_delivery',
            insurance: selectedInsurance,
            createdAt: new Date()
        };
        
        DataStore.purchases.push(purchase);
        closePurchaseModal();
        showToast('ชำระเงินสำเร็จ! รอแอดมินส่งข้อมูลไอดี', 'success');
        showPage('dashboard');
        renderDashboard();
    }, 2000);
}

function confirmReceived(purchaseId) {
    const purchase = DataStore.purchases.find(p => p.id === purchaseId);
    if (!purchase) return;
    
    purchase.status = 'completed';
    
    // Add coins to seller
    const listing = DataStore.listings.find(l => l.id === purchase.listingId);
    if (listing) {
        const seller = DataStore.users.find(u => u.id === listing.sellerId);
        if (seller) {
            seller.coins += listing.price;
            seller.totalSales++;
        }
    }
    
    showToast('ยืนยันรับสินค้าสำเร็จ!', 'success');
    
    // Show ID card
    showIdCard(purchase);
}

function showIdCard(purchase) {
    const listing = DataStore.listings.find(l => l.id === purchase.listingId);
    if (!listing) return;
    
    const container = document.getElementById('idCardContainer');
    container.innerHTML = `
        <div class="id-card">
            <div class="id-card-header">
                <div class="id-card-logo">VALO<span>MARKET</span></div>
                <span class="id-card-rank listing-rank ${listing.rank}">${formatRank(listing.rank)}</span>
            </div>
            <div class="id-card-body">
                <div class="id-card-field">
                    <label>RIOT ID / EMAIL</label>
                    <div class="value">${listing.loginId}</div>
                </div>
                <div class="id-card-field">
                    <label>PASSWORD</label>
                    <div class="value">${listing.loginPassword}</div>
                </div>
            </div>
            <div class="id-card-footer">
                <span>Purchase #${purchase.id}</span>
                <span>${formatDate(purchase.createdAt)}</span>
            </div>
        </div>
    `;
    
    document.getElementById('idCardModal').classList.add('active');
}

function closeIdCardModal() {
    document.getElementById('idCardModal').classList.remove('active');
}

function downloadIdCard() {
    showToast('กำลังดาวน์โหลด...', 'info');
    // In real app, this would generate an image
    setTimeout(() => {
        showToast('ดาวน์โหลดสำเร็จ!', 'success');
    }, 1000);
}

// ==========================================
// DASHBOARD
// ==========================================
function renderDashboard() {
    if (!currentUser) return;
    
    // Update stats
    document.getElementById('dashCoins').textContent = currentUser.coins.toLocaleString();
    document.getElementById('dashSales').textContent = currentUser.totalSales;
    document.getElementById('dashPending').textContent = DataStore.pendingListings.filter(l => l.sellerId === currentUser.id).length;
    document.getElementById('dashRating').textContent = currentUser.rating > 0 ? currentUser.rating.toFixed(1) : '-';
    document.getElementById('withdrawableCoins').textContent = currentUser.coins.toLocaleString();
    
    renderSalesList();
    renderPurchasesList();
    renderReviewsList();
}

function switchDashboardTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.dashboard-tab').forEach(t => t.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(`tab-${tab}`).classList.add('active');
}

function renderSalesList() {
    const list = document.getElementById('salesList');
    const sales = DataStore.listings.filter(l => l.sellerId === currentUser?.id);
    const pending = DataStore.pendingListings.filter(l => l.sellerId === currentUser?.id);
    
    const all = [...sales, ...pending].sort((a, b) => b.createdAt - a.createdAt);
    
    if (all.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-store"></i>
                <p>ยังไม่มีรายการขาย</p>
            </div>
        `;
        return;
    }
    
    list.innerHTML = all.map(item => `
        <div class="sale-item">
            <div class="item-info">
                <div class="item-image">
                    <img src="${item.images[0] || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100'}" alt="${item.title}">
                </div>
                <div class="item-details">
                    <h4>${item.title}</h4>
                    <p>฿${item.price.toLocaleString()} • ${formatDate(item.createdAt)}</p>
                </div>
            </div>
            <span class="item-status ${item.status}">${getStatusText(item.status)}</span>
        </div>
    `).join('');
}

function renderPurchasesList() {
    const list = document.getElementById('purchasesList');
    const purchases = DataStore.purchases.filter(p => p.buyerId === currentUser?.id);
    
    if (purchases.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-bag"></i>
                <p>ยังไม่มีรายการซื้อ</p>
            </div>
        `;
        return;
    }
    
    list.innerHTML = purchases.map(purchase => {
        const listing = DataStore.listings.find(l => l.id === purchase.listingId);
        return `
            <div class="purchase-item">
                <div class="item-info">
                    <div class="item-image">
                        <img src="${listing?.images[0] || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100'}" alt="${listing?.title}">
                    </div>
                    <div class="item-details">
                        <h4>${listing?.title || 'Unknown'}</h4>
                        <p>฿${listing?.price.toLocaleString() || 0} • ประกัน ${purchase.insurance} วัน</p>
                    </div>
                </div>
                <div class="item-actions">
                    <span class="item-status ${purchase.status}">${getStatusText(purchase.status)}</span>
                    ${purchase.status === 'pending_delivery' ? `
                        <button class="btn-primary btn-small" onclick="confirmReceived(${purchase.id})">ยืนยันรับสินค้า</button>
                    ` : ''}
                    ${purchase.status === 'completed' ? `
                        <button class="btn-secondary btn-small" onclick="showIdCard({id: ${purchase.id}, listingId: ${purchase.listingId}, createdAt: new Date('${purchase.createdAt}')})">ดูข้อมูลไอดี</button>
                    ` : ''}
                    <button class="btn-secondary btn-small" onclick="openDispute(${purchase.id})">
                        <i class="fas fa-exclamation-triangle"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function renderReviewsList() {
    const list = document.getElementById('reviewsList');
    const reviews = DataStore.reviews.filter(r => r.sellerId === currentUser?.id || r.buyerId === currentUser?.id);
    
    if (reviews.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-star"></i>
                <p>ยังไม่มีรีวิว</p>
            </div>
        `;
        return;
    }
    
    list.innerHTML = reviews.map(review => {
        const buyer = DataStore.users.find(u => u.id === review.buyerId);
        return `
            <div class="review-item">
                <div class="item-info">
                    <div class="seller-avatar" style="width: 50px; height: 50px; font-size: 20px;">
                        <i class="fas fa-user-circle"></i>
                    </div>
                    <div class="item-details">
                        <h4>${buyer?.username || 'Unknown'}</h4>
                        <p>${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)} ${review.comment}</p>
                    </div>
                </div>
                <span style="color: var(--text-muted); font-size: 13px;">${formatDate(review.createdAt)}</span>
            </div>
        `;
    }).join('');
}

function requestWithdraw() {
    if (!currentUser) return;
    
    const amount = parseInt(document.getElementById('withdrawAmount').value);
    const method = document.getElementById('withdrawMethod').value;
    
    if (!amount || amount < 100) {
        showToast('จำนวนขั้นต่ำในการถอน 100 Coins', 'error');
        return;
    }
    
    if (amount > currentUser.coins) {
        showToast('Coins ไม่เพียงพอ', 'error');
        return;
    }
    
    const withdrawal = {
        id: DataStore.withdrawals.length + 1,
        userId: currentUser.id,
        amount: amount,
        method: method,
        status: 'pending',
        createdAt: new Date()
    };
    
    DataStore.withdrawals.push(withdrawal);
    currentUser.coins -= amount;
    
    updateUI();
    renderDashboard();
    showToast('ส่งคำขอถอนเงินสำเร็จ! รอแอดมินอนุมัติ', 'success');
    document.getElementById('withdrawAmount').value = '';
}

function openDispute(purchaseId) {
    const reason = prompt('ระบุเหตุผลในการเปิดข้อพิพาท:');
    if (!reason) return;
    
    const dispute = {
        id: DataStore.disputes.length + 1,
        purchaseId: purchaseId,
        buyerId: currentUser.id,
        reason: reason,
        status: 'open',
        createdAt: new Date()
    };
    
    DataStore.disputes.push(dispute);
    showToast('เปิดข้อพิพาทสำเร็จ! แอดมินจะติดต่อกลับ', 'info');
}

// ==========================================
// ADMIN PANEL
// ==========================================
function renderAdminPanel() {
    updateAdminBadges();
    renderPendingList();
    renderUsersTable();
    renderAdminListings();
    renderWithdrawalsList();
    renderDisputesList();
    renderReports();
}

function updateAdminBadges() {
    document.getElementById('pendingBadge').textContent = DataStore.pendingListings.length;
    document.getElementById('withdrawBadge').textContent = DataStore.withdrawals.filter(w => w.status === 'pending').length;
    document.getElementById('disputeBadge').textContent = DataStore.disputes.filter(d => d.status === 'open').length;
}

function switchAdminTab(tab) {
    document.querySelectorAll('.admin-nav-item').forEach(item => item.classList.remove('active'));
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    
    event.target.closest('.admin-nav-item').classList.add('active');
    document.getElementById(`admin-${tab}`).classList.add('active');
}

function renderPendingList() {
    const list = document.getElementById('pendingList');
    
    if (DataStore.pendingListings.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-check-circle"></i>
                <p>ไม่มีรายการรอตรวจสอบ</p>
            </div>
        `;
        return;
    }
    
    list.innerHTML = DataStore.pendingListings.map(item => {
        const seller = DataStore.users.find(u => u.id === item.sellerId);
        return `
            <div class="pending-item">
                <div class="pending-header">
                    <span class="pending-id">#${item.id}</span>
                    <span class="pending-date">${formatDate(item.createdAt)}</span>
                </div>
                <div class="pending-details">
                    <div class="pending-detail">
                        <span>ผู้ขาย</span>
                        <span>${seller?.username || 'Unknown'}</span>
                    </div>
                    <div class="pending-detail">
                        <span>ราคา</span>
                        <span>฿${item.price.toLocaleString()}</span>
                    </div>
                    <div class="pending-detail">
                        <span>Rank</span>
                        <span>${formatRank(item.rank)}</span>
                    </div>
                    <div class="pending-detail">
                        <span>ประเภท</span>
                        <span>${item.type === 'instant' ? 'ขายให้เว็บ' : 'ลงขายในตลาด'}</span>
                    </div>
                </div>
                <div class="pending-actions">
                    <button class="btn-approve" onclick="approveListing(${item.id})">
                        <i class="fas fa-check"></i> อนุมัติ
                    </button>
                    <button class="btn-reject" onclick="rejectListing(${item.id})">
                        <i class="fas fa-times"></i> ปฏิเสธ
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function approveListing(id) {
    const index = DataStore.pendingListings.findIndex(l => l.id === id);
    if (index === -1) return;
    
    const listing = DataStore.pendingListings[index];
    listing.status = 'approved';
    listing.id = DataStore.listings.length + 1;
    
    if (listing.type === 'instant') {
        // Give money to seller immediately (minus fee)
        const seller = DataStore.users.find(u => u.id === listing.sellerId);
        if (seller) {
            const fee = listing.price * 0.15;
            seller.coins += listing.price - fee;
        }
        showToast('อนุมัติและจ่ายเงินให้ผู้ขายแล้ว', 'success');
    } else {
        DataStore.listings.push(listing);
        showToast('อนุมัติและลงขายในตลาดแล้ว', 'success');
    }
    
    DataStore.pendingListings.splice(index, 1);
    renderAdminPanel();
}

function rejectListing(id) {
    const reason = prompt('ระบุเหตุผลในการปฏิเสธ:');
    if (!reason) return;
    
    const index = DataStore.pendingListings.findIndex(l => l.id === id);
    if (index !== -1) {
        DataStore.pendingListings.splice(index, 1);
        showToast('ปฏิเสธรายการแล้ว', 'info');
        renderAdminPanel();
    }
}

function renderUsersTable() {
    const table = document.getElementById('usersTable');
    
    table.innerHTML = `
        <div class="table-header">
            <span>ID</span>
            <span>Username</span>
            <span>ประเภท</span>
            <span>Coins</span>
            <span>สมาชิก</span>
            <span>การกระทำ</span>
        </div>
        ${DataStore.users.map(user => `
            <div class="table-row">
                <span>#${user.id}</span>
                <span>${user.username}</span>
                <span><span class="user-type-badge ${user.type}">${getUserTypeText(user.type)}</span></span>
                <span>${user.coins.toLocaleString()}</span>
                <span>${user.membership ? user.membership.toUpperCase() : '-'}</span>
                <span>
                    <button class="btn-small btn-secondary" onclick="viewUserDetails(${user.id})">ดู</button>
                </span>
            </div>
        `).join('')}
    `;
}

function searchUsers() {
    const query = document.getElementById('userSearch').value.toLowerCase();
    const filtered = DataStore.users.filter(u => 
        u.username.toLowerCase().includes(query) || 
        u.phone.includes(query)
    );
    
    const table = document.getElementById('usersTable');
    table.innerHTML = `
        <div class="table-header">
            <span>ID</span>
            <span>Username</span>
            <span>ประเภท</span>
            <span>Coins</span>
            <span>สมาชิก</span>
            <span>การกระทำ</span>
        </div>
        ${filtered.map(user => `
            <div class="table-row">
                <span>#${user.id}</span>
                <span>${user.username}</span>
                <span><span class="user-type-badge ${user.type}">${getUserTypeText(user.type)}</span></span>
                <span>${user.coins.toLocaleString()}</span>
                <span>${user.membership ? user.membership.toUpperCase() : '-'}</span>
                <span>
                    <button class="btn-small btn-secondary" onclick="viewUserDetails(${user.id})">ดู</button>
                </span>
            </div>
        `).join('')}
    `;
}

function renderAdminListings() {
    const table = document.getElementById('adminListingsTable');
    
    table.innerHTML = DataStore.listings.map(listing => {
        const seller = DataStore.users.find(u => u.id === listing.sellerId);
        return `
            <div class="pending-item">
                <div class="pending-header">
                    <span class="pending-id">#${listing.id} - ${listing.title}</span>
                    <span class="item-status ${listing.status}">${getStatusText(listing.status)}</span>
                </div>
                <div class="pending-details">
                    <div class="pending-detail">
                        <span>ผู้ขาย</span>
                        <span>${seller?.username || 'Unknown'}</span>
                    </div>
                    <div class="pending-detail">
                        <span>ราคา</span>
                        <span>฿${listing.price.toLocaleString()}</span>
                    </div>
                    <div class="pending-detail">
                        <span>Rank</span>
                        <span>${formatRank(listing.rank)}</span>
                    </div>
                    <div class="pending-detail">
                        <span>ลงขายเมื่อ</span>
                        <span>${formatDate(listing.createdAt)}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderWithdrawalsList() {
    const list = document.getElementById('withdrawalsList');
    const pending = DataStore.withdrawals.filter(w => w.status === 'pending');
    
    if (pending.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-check-circle"></i>
                <p>ไม่มีคำขอถอนเงินรอดำเนินการ</p>
            </div>
        `;
        return;
    }
    
    list.innerHTML = pending.map(withdrawal => {
        const user = DataStore.users.find(u => u.id === withdrawal.userId);
        return `
            <div class="withdrawal-item">
                <div class="pending-header">
                    <span class="pending-id">#${withdrawal.id}</span>
                    <span class="pending-date">${formatDate(withdrawal.createdAt)}</span>
                </div>
                <div class="pending-details">
                    <div class="pending-detail">
                        <span>ผู้ใช้</span>
                        <span>${user?.username || 'Unknown'}</span>
                    </div>
                    <div class="pending-detail">
                        <span>จำนวน</span>
                        <span>฿${withdrawal.amount.toLocaleString()}</span>
                    </div>
                    <div class="pending-detail">
                        <span>วิธี</span>
                        <span>${getMethodText(withdrawal.method)}</span>
                    </div>
                </div>
                <div class="pending-actions">
                    <button class="btn-approve" onclick="approveWithdrawal(${withdrawal.id})">
                        <i class="fas fa-check"></i> อนุมัติ
                    </button>
                    <button class="btn-reject" onclick="rejectWithdrawal(${withdrawal.id})">
                        <i class="fas fa-times"></i> ปฏิเสธ
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function approveWithdrawal(id) {
    const withdrawal = DataStore.withdrawals.find(w => w.id === id);
    if (withdrawal) {
        withdrawal.status = 'approved';
        showToast('อนุมัติการถอนเงินแล้ว', 'success');
        renderAdminPanel();
    }
}

function rejectWithdrawal(id) {
    const withdrawal = DataStore.withdrawals.find(w => w.id === id);
    if (withdrawal) {
        // Return coins to user
        const user = DataStore.users.find(u => u.id === withdrawal.userId);
        if (user) {
            user.coins += withdrawal.amount;
        }
        withdrawal.status = 'rejected';
        showToast('ปฏิเสธและคืน Coins ให้ผู้ใช้แล้ว', 'info');
        renderAdminPanel();
    }
}

function renderDisputesList() {
    const list = document.getElementById('disputesList');
    const open = DataStore.disputes.filter(d => d.status === 'open');
    
    if (open.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-check-circle"></i>
                <p>ไม่มีข้อพิพาทที่ต้องจัดการ</p>
            </div>
        `;
        return;
    }
    
    list.innerHTML = open.map(dispute => {
        const buyer = DataStore.users.find(u => u.id === dispute.buyerId);
        const purchase = DataStore.purchases.find(p => p.id === dispute.purchaseId);
        return `
            <div class="dispute-item">
                <div class="pending-header">
                    <span class="pending-id">Dispute #${dispute.id}</span>
                    <span class="pending-date">${formatDate(dispute.createdAt)}</span>
                </div>
                <div class="pending-details">
                    <div class="pending-detail">
                        <span>ผู้ร้อง</span>
                        <span>${buyer?.username || 'Unknown'}</span>
                    </div>
                    <div class="pending-detail">
                        <span>Purchase</span>
                        <span>#${dispute.purchaseId}</span>
                    </div>
                    <div class="pending-detail" style="grid-column: span 2;">
                        <span>เหตุผล</span>
                        <span>${dispute.reason}</span>
                    </div>
                </div>
                <div class="pending-actions">
                    <button class="btn-approve" onclick="resolveDispute(${dispute.id}, 'buyer')">
                        <i class="fas fa-user"></i> คืนเงินผู้ซื้อ
                    </button>
                    <button class="btn-reject" onclick="resolveDispute(${dispute.id}, 'seller')">
                        <i class="fas fa-store"></i> ให้เงินผู้ขาย
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function resolveDispute(id, favor) {
    const dispute = DataStore.disputes.find(d => d.id === id);
    if (!dispute) return;
    
    dispute.status = 'resolved';
    
    if (favor === 'buyer') {
        showToast('คืนเงินให้ผู้ซื้อแล้ว', 'success');
    } else {
        showToast('จ่ายเงินให้ผู้ขายแล้ว', 'success');
    }
    
    renderAdminPanel();
}

function renderReports() {
    // Calculate stats
    const today = new Date();
    const todaySales = DataStore.purchases.filter(p => 
        p.status === 'completed' && 
        new Date(p.createdAt).toDateString() === today.toDateString()
    );
    
    const monthSales = DataStore.purchases.filter(p => 
        p.status === 'completed' && 
        new Date(p.createdAt).getMonth() === today.getMonth()
    );
    
    let todayRevenue = 0;
    let monthRevenue = 0;
    let totalFees = 0;
    
    todaySales.forEach(p => {
        const listing = DataStore.listings.find(l => l.id === p.listingId);
        if (listing) todayRevenue += listing.price;
    });
    
    monthSales.forEach(p => {
        const listing = DataStore.listings.find(l => l.id === p.listingId);
        if (listing) {
            monthRevenue += listing.price;
            totalFees += listing.price * 0.1; // 10% fee
        }
    });
    
    document.getElementById('todayRevenue').textContent = `฿${todayRevenue.toLocaleString()}`;
    document.getElementById('monthRevenue').textContent = `฿${monthRevenue.toLocaleString()}`;
    document.getElementById('totalSales').textContent = DataStore.purchases.filter(p => p.status === 'completed').length;
    document.getElementById('totalFees').textContent = `฿${totalFees.toLocaleString()}`;
}

// ==========================================
// MEMBERSHIP
// ==========================================
function buyMembership(tier) {
    if (!currentUser) {
        showToast('กรุณาเข้าสู่ระบบก่อน', 'error');
        showAuthModal();
        return;
    }
    
    if (currentUser.type === 'buyer') {
        showToast('แพ็กเกจสมาชิกสำหรับผู้ขายเท่านั้น', 'error');
        return;
    }
    
    const prices = { bronze: 99, silver: 199, gold: 299 };
    
    showToast(`กำลังดำเนินการซื้อแพ็กเกจ ${tier.toUpperCase()}...`, 'info');
    
    setTimeout(() => {
        currentUser.membership = tier;
        showToast(`ซื้อแพ็กเกจ ${tier.toUpperCase()} สำเร็จ!`, 'success');
    }, 1500);
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================
function formatRank(rank) {
    const ranks = {
        radiant: 'Radiant',
        immortal3: 'Immortal 3',
        immortal2: 'Immortal 2',
        immortal1: 'Immortal 1',
        immortal: 'Immortal',
        ascendant3: 'Ascendant 3',
        ascendant2: 'Ascendant 2',
        ascendant1: 'Ascendant 1',
        ascendant: 'Ascendant',
        diamond3: 'Diamond 3',
        diamond2: 'Diamond 2',
        diamond1: 'Diamond 1',
        diamond: 'Diamond',
        platinum3: 'Platinum 3',
        platinum2: 'Platinum 2',
        platinum1: 'Platinum 1',
        platinum: 'Platinum',
        gold3: 'Gold 3',
        gold2: 'Gold 2',
        gold1: 'Gold 1',
        gold: 'Gold',
        silver3: 'Silver 3',
        silver2: 'Silver 2',
        silver1: 'Silver 1',
        silver: 'Silver',
        bronze3: 'Bronze 3',
        bronze2: 'Bronze 2',
        bronze1: 'Bronze 1',
        bronze: 'Bronze',
        iron3: 'Iron 3',
        iron2: 'Iron 2',
        iron1: 'Iron 1',
        iron: 'Iron'
    };
    return ranks[rank] || rank;
}

function getBadgeText(badge) {
    const badges = {
        new: 'ใหม่',
        hot: 'ขายดี',
        featured: 'แนะนำ'
    };
    return badges[badge] || badge;
}

function getStatusText(status) {
    const statuses = {
        pending: 'รอตรวจสอบ',
        approved: 'อนุมัติแล้ว',
        rejected: 'ถูกปฏิเสธ',
        completed: 'เสร็จสิ้น',
        pending_delivery: 'รอส่งมอบ'
    };
    return statuses[status] || status;
}

function getUserTypeText(type) {
    const types = {
        buyer: 'ผู้ซื้อ',
        seller: 'ผู้ขาย',
        both: 'ทั้งคู่'
    };
    return types[type] || type;
}

function getMethodText(method) {
    const methods = {
        bank: 'โอนบัญชี',
        promptpay: 'พร้อมเพย์',
        truewallet: 'TrueMoney'
    };
    return methods[method] || method;
}

function formatDate(date) {
    if (!date) return '-';
    const d = new Date(date);
    return d.toLocaleDateString('th-TH', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
    });
}

// ==========================================
// OTP INPUT HANDLING
// ==========================================
function setupOTPInputs() {
    document.querySelectorAll('.otp-inputs').forEach(container => {
        const inputs = container.querySelectorAll('.otp-input');
        
        inputs.forEach((input, index) => {
            input.addEventListener('input', (e) => {
                if (e.target.value && index < inputs.length - 1) {
                    inputs[index + 1].focus();
                }
            });
            
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !e.target.value && index > 0) {
                    inputs[index - 1].focus();
                }
            });
            
            input.addEventListener('paste', (e) => {
                e.preventDefault();
                const paste = e.clipboardData.getData('text').slice(0, 6);
                paste.split('').forEach((char, i) => {
                    if (inputs[i]) inputs[i].value = char;
                });
            });
        });
    });
}

function resendOTP() {
    showToast('ส่ง OTP อีกครั้งแล้ว', 'success');
}

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    toast.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ==========================================
// ANIMATED STATS
// ==========================================
function animateStats() {
    const counters = document.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        // Start animation when element is in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// ==========================================
// VIEW USER DETAILS (Admin)
// ==========================================
function viewUserDetails(userId) {
    const user = DataStore.users.find(u => u.id === userId);
    if (!user) return;
    
    alert(`
        User Details:
        ID: ${user.id}
        Username: ${user.username}
        Phone: ${user.phone}
        Type: ${getUserTypeText(user.type)}
        Coins: ${user.coins.toLocaleString()}
        Membership: ${user.membership || 'None'}
        Rating: ${user.rating}
        Total Sales: ${user.totalSales}
    `);
}

// Initialize on load
console.log('VALO MARKET - Initialized');
