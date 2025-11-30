// server.js - Backend Server (Node.js/Express)
// ระบบ Valo Market ที่เชื่อมต่อกับ MongoDB

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken'); // ใช้สำหรับสร้างและตรวจสอบโทเค็น
const User = require('./models/User'); // ในการใช้งานจริงควรแยก Models ออกไป
const Listing = require('./models/Listing');
const Transaction = require('./models/Transaction');

const app = express();
const PORT = 3000;
const JWT_SECRET = 'VALO_MARKET_SECRET_KEY_123456'; // *** ควรเก็บใน .env file ***

// ============================================
// 1. CONFIG & CONNECTION
// ============================================

app.use(cors({ origin: 'http://localhost:8080' })); // ให้ Frontend เข้าถึงได้
app.use(bodyParser.json());

const MONGO_URI = 'mongodb://localhost:27017/valomarket_real'; // เปลี่ยนเป็น URI ฐานข้อมูลจริงของคุณ
mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ MongoDB Connected Successfully'))
    .catch(err => console.error('❌ DB Connection Error:', err.message));


// ============================================
// 2. MONGOOSE SCHEMAS (รวมไว้ในไฟล์เดียวเพื่อความสะดวก)
// ============================================

// A. User Schema
const userSchema = new mongoose.Schema({
    username: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    googleId: { type: String, unique: true, sparse: true }, 
    phone: { type: String, sparse: true },
    isVerified: { type: Boolean, default: false },
    coinsBalance: { type: Number, default: 0, min: 0 },
    userType: { 
        type: String, 
        enum: ['buyer', 'seller', 'both', 'admin'], 
        default: 'buyer' 
    },
    otpCode: { type: String, select: false },
    otpExpires: { type: Date, select: false },
}, { timestamps: true });
const User = mongoose.model('User', userSchema);

// B. Listing Schema
const listingSchema = new mongoose.Schema({
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true, min: 1 },
    rank: { type: String },
    peakRank: { type: String },
    skins: { type: Number, default: 0 },
    featuredSkins: { type: String },
    images: [{ type: String }],
    status: { 
        type: String, 
        enum: ['pending', 'approved', 'sold', 'rejected'], 
        default: 'pending' 
    },
}, { timestamps: true });
const Listing = mongoose.model('Listing', listingSchema);

// C. Transaction Schema
const transactionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['deposit', 'withdrawal', 'purchase', 'sale_credit'], required: true },
    amount: { type: Number, required: true, min: 0 }, 
    status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
    referenceId: { type: String }, 
    details: { type: Object }, 
}, { timestamps: true });
const Transaction = mongoose.model('Transaction', transactionSchema);


// ============================================
// 3. MIDDLEWARE & UTILITIES
// ============================================

/**
 * Utility: สร้าง JWT
 */
function createToken(userId) {
    return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
}

/**
 * Middleware สำหรับตรวจสอบ JWT (Authentication)
 */
const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authentication required. No token provided.' });
    }

    const token = authHeader.split(' ')[1];
    
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = await User.findById(decoded.userId).select('-otpCode -otpExpires');
        
        if (!req.user) return res.status(404).json({ message: 'User not found.' });

        next();
    } catch (error) {
        // เช่น TokenExpiredError, JsonWebTokenError
        res.status(403).json({ message: 'Invalid or expired token.', error: error.name });
    }
};

/**
 * Middleware สำหรับตรวจสอบสิทธิ์ Admin (Authorization)
 */
const adminMiddleware = (req, res, next) => {
    if (!req.user || req.user.userType !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Admin role required.' });
    }
    next();
};

/**
 * Utility: สร้างรหัส OTP สุ่ม (สำหรับจำลอง)
 */
function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}


// ============================================
// 4. API ENDPOINTS
// ============================================

// --------------------------------------------
// 4.1 AUTH & USER (Gmail, OTP, Info)
// --------------------------------------------

// API: Mock Google Callback (Simulates login success)
app.post('/api/auth/google/callback', async (req, res) => {
    const { googleId, email, username } = req.body; 
    
    if (!googleId || !email || !username) {
        return res.status(400).json({ message: 'Missing required Google data.' });
    }

    // 1. Find or Create User
    let user = await User.findOne({ email });
    if (!user) {
        user = await User.create({ 
            googleId, 
            email, 
            username,
            userType: (email.endsWith('@admin.com') ? 'admin' : 'buyer') // Mock Admin creation for testing
        });
    } else if (user.googleId !== googleId) {
        // Link Google ID if user exists but logged in via Google for the first time
        user.googleId = googleId;
        await user.save();
    }

    // 2. Generate JWT
    const token = createToken(user._id);
    
    // 3. Return user data (excluding sensitive fields) and token
    const userToReturn = user.toObject();
    delete userToReturn.otpCode;
    delete userToReturn.otpExpires;

    res.json({ 
        success: true, 
        token, 
        user: userToReturn 
    });
});


// API: Get Current User Details (Protected route)
app.get('/api/user/me', authMiddleware, async (req, res) => {
    // req.user ถูก populate โดย authMiddleware
    res.json({ success: true, user: req.user });
});

// API: Send OTP to phone (For verification/update)
app.post('/api/auth/send-otp', authMiddleware, async (req, res) => {
    const { phone } = req.body;
    const userId = req.user._id;

    // 1. Generate & Store OTP
    const otpCode = generateOTP();
    const otpExpires = new Date(Date.now() + 60 * 1000); // 60 seconds expiry

    // 2. Update User (Add phone if not present, update OTP)
    const user = await User.findByIdAndUpdate(
        userId, 
        { phone, otpCode, otpExpires }, 
        { new: true, select: '+otpCode +otpExpires' } // ต้องดึง OTP ออกมาด้วยเพื่อ Mock SMS
    );
    
    // 3. [MOCK] Call SMS Service
    console.log(`[MOCK SMS] Sending OTP ${user.otpCode} to ${phone}`);

    res.json({ success: true, message: 'OTP sent successfully. Expiring in 60s.', mock_otp: user.otpCode });
});

// API: Verify OTP
app.post('/api/auth/verify-otp', authMiddleware, async (req, res) => {
    const { otpCode } = req.body;
    const userId = req.user._id;
    
    // 1. Find User and Check Code/Expiry
    const user = await User.findOne({ 
        _id: userId, 
        otpCode, 
        otpExpires: { $gt: Date.now() } 
    }).select('+otpCode +otpExpires');

    if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid or expired OTP.' });
    }

    // 2. Verification Success: Update isVerified flag and clear OTP fields
    user.isVerified = true;
    user.otpCode = undefined;
    user.otpExpires = undefined;
    await user.save();
    
    // 3. Return updated user
    res.json({ success: true, user: user.toObject(), message: 'Phone verification successful.' });
});

// --------------------------------------------
// 4.2 LISTINGS (Marketplace)
// --------------------------------------------

// API: Get All Approved Listings
app.get('/api/listings', async (req, res) => {
    try {
        const approvedListings = await Listing.find({ status: 'approved' })
            .populate('sellerId', 'username rating totalSales')
            .sort({ createdAt: -1 });
        res.json(approvedListings);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching listings.', error: error.message });
    }
});

// API: Initiate Purchase (Protected route)
app.post('/api/listings/:id/purchase', authMiddleware, async (req, res) => {
    const listingId = req.params.id;
    const buyerId = req.user._id;

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const listing = await Listing.findOne({ _id: listingId, status: 'approved' }).session(session);
        if (!listing) throw new Error('Listing not found or not available.');
        if (listing.sellerId.equals(buyerId)) throw new Error('Cannot buy your own listing.');

        const buyer = await User.findById(buyerId).session(session);
        if (buyer.coinsBalance < listing.price) throw new Error('Insufficient coins balance.');

        // 1. Deduct Coins from Buyer
        buyer.coinsBalance -= listing.price;
        await buyer.save({ session });

        // 2. Create Purchase Transaction for Buyer
        await Transaction.create([{
            userId: buyerId,
            type: 'purchase',
            amount: listing.price,
            status: 'completed',
            details: { listingId: listing._id, sellerId: listing.sellerId }
        }], { session });

        // 3. Change Listing status to 'sold'
        listing.status = 'sold';
        await listing.save({ session });
        
        // 4. Credit Seller (Optional: can be 'pending' until buyer confirms receipt)
        // For simplicity: We directly credit the seller. For Escrow, this credit is 'pending'.
        const seller = await User.findById(listing.sellerId).session(session);
        seller.coinsBalance += listing.price;
        seller.totalSales = (seller.totalSales || 0) + 1;
        await seller.save({ session });
        
        // 5. Create Sale Transaction for Seller
        await Transaction.create([{
            userId: listing.sellerId,
            type: 'sale_credit',
            amount: listing.price,
            status: 'completed',
            details: { listingId: listing._id, buyerId: buyerId }
        }], { session });


        await session.commitTransaction();
        res.json({ success: true, message: 'Purchase successful! The account details are now available on your Dashboard.' });

    } catch (error) {
        await session.abortTransaction();
        res.status(400).json({ message: error.message || 'Purchase failed due to a system error.' });
    } finally {
        session.endSession();
    }
});


// --------------------------------------------
// 4.3 COINS & WITHDRAWAL
// --------------------------------------------

// (ละเว้น Deposit API และ Webhook เพื่อให้โค้ดสั้นลง แต่สามารถเพิ่มกลับมาได้ตามคำตอบที่แล้ว)

// API: Request Withdrawal (Protected route)
app.post('/api/coins/withdraw', authMiddleware, async (req, res) => {
    const { amount, bankAccount, bankName } = req.body;
    const userId = req.user._id;
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const user = await User.findById(userId).session(session);

        if (!user.isVerified) throw new Error('Must verify phone/identity to withdraw.');
        if (amount < 100) throw new Error('Minimum withdrawal amount is 100 Coins.');
        if (amount > user.coinsBalance) throw new Error('Insufficient coins.');

        // 1. Deduct Coins from User
        user.coinsBalance -= amount;
        await user.save({ session });

        // 2. Create Pending Withdrawal Transaction
        await Transaction.create([{
            userId,
            type: 'withdrawal',
            amount: amount,
            status: 'pending',
            details: { bankAccount, bankName }
        }], { session });
        
        await session.commitTransaction();
        res.json({ success: true, message: 'Withdrawal request submitted. Waiting for Admin approval.' });

    } catch (error) {
        await session.abortTransaction();
        res.status(400).json({ message: error.message });
    } finally {
        session.endSession();
    }
});


// --------------------------------------------
// 4.4 ADMIN ACTIONS
// --------------------------------------------

// API: Admin View Pending Listings 
app.get('/api/admin/listings/pending', authMiddleware, adminMiddleware, async (req, res) => {
    const pendingListings = await Listing.find({ status: 'pending' }).populate('sellerId', 'username email');
    res.json(pendingListings);
});

// API: Admin Approve Listing 
app.put('/api/admin/listings/:id/approve', authMiddleware, adminMiddleware, async (req, res) => {
    const listingId = req.params.id;
    const listing = await Listing.findByIdAndUpdate(listingId, { status: 'approved' }, { new: true });
    
    if (!listing) return res.status(404).json({ message: 'Listing not found.' });

    res.json({ success: true, message: 'Listing approved and is now live.', listing });
});

// API: Admin View Pending Withdrawals
app.get('/api/admin/withdrawals/pending', authMiddleware, adminMiddleware, async (req, res) => {
    const pendingWithdrawals = await Transaction.find({ type: 'withdrawal', status: 'pending' }).populate('userId', 'username email phone');
    res.json(pendingWithdrawals);
});

// API: Admin Complete Withdrawal (Simulates transferring money)
app.put('/api/admin/withdrawals/:id/complete', authMiddleware, adminMiddleware, async (req, res) => {
    const transactionId = req.params.id;

    const transaction = await Transaction.findOneAndUpdate(
        { _id: transactionId, status: 'pending', type: 'withdrawal' },
        { status: 'completed' },
        { new: true }
    );
    
    if (!transaction) return res.status(404).json({ message: 'Pending withdrawal transaction not found.' });

    res.json({ success: true, message: `Withdrawal ID ${transactionId} marked as completed.`, transaction });
});


// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Backend Server running on http://localhost:${PORT}`);
    console.log(`Database: ${MONGO_URI}`);
});
