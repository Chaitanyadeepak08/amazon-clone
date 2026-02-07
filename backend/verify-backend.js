import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:5000/api';
let token = '';
let userId = '';

const testUser = {
    name: 'Test User',
    email: `test${Date.now()}@example.com`,
    password: 'password123'
};

const product = {
    productId: 1,
    title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
    price: 109.95,
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
    category: "men's clothing",
    quantity: 1
};

async function runTests() {
    console.log('🚀 Starting Backend Verification...\n');

    try {
        // 1. Register User
        console.log('1. Testing Registration...');
        const registerRes = await fetch(`${BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(testUser)
        });
        const registerData = await registerRes.json();

        if (registerRes.ok) {
            console.log('✅ Registration successful');
            token = registerData.token;
            userId = registerData._id;
        } else {
            throw new Error(`Registration failed: ${registerData.message}`);
        }

        // 2. Login User
        console.log('\n2. Testing Login...');
        const loginRes = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: testUser.email, password: testUser.password })
        });
        const loginData = await loginRes.json();

        if (loginRes.ok) {
            console.log('✅ Login successful');
            if (loginData.token !== token) console.log('⚠️  Token mismatch (expected for new login)');
            token = loginData.token; // Update token
        } else {
            throw new Error(`Login failed: ${loginData.message}`);
        }

        // 3. Get Profile
        console.log('\n3. Testing Get Profile...');
        const profileRes = await fetch(`${BASE_URL}/auth/profile`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (profileRes.ok) {
            console.log('✅ Get Profile successful');
        } else {
            throw new Error('Get Profile failed');
        }

        // 4. Update Cart
        console.log('\n4. Testing Update Cart...');
        const cartRes = await fetch(`${BASE_URL}/cart`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ cart: [product] })
        });
        const cartData = await cartRes.json();

        if (cartRes.ok && cartData.length === 1 && cartData[0].productId === 1) {
            console.log('✅ Update Cart successful');
        } else {
            throw new Error('Update Cart failed');
        }

        // 5. Get Cart
        console.log('\n5. Testing Get Cart...');
        const getCartRes = await fetch(`${BASE_URL}/cart`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const getCartData = await getCartRes.json();

        if (getCartRes.ok && getCartData.length === 1) {
            console.log('✅ Get Cart successful');
        } else {
            throw new Error('Get Cart failed');
        }

        // 6. Create Order
        console.log('\n6. Testing Create Order...');
        const orderData = {
            items: [product],
            totalAmount: product.price,
            shippingAddress: {
                address: '123 Test St',
                city: 'Test City',
                postalCode: '12345',
                country: 'Test Country'
            },
            paymentMethod: 'Credit Card'
        };

        const orderRes = await fetch(`${BASE_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(orderData)
        });
        const orderResult = await orderRes.json();

        if (orderRes.ok && orderResult.totalAmount === product.price) {
            console.log('✅ Create Order successful');
        } else {
            throw new Error(`Create Order failed: ${orderResult.message}`);
        }

        // 7. Get User Orders
        console.log('\n7. Testing Get User Orders...');
        const getOrdersRes = await fetch(`${BASE_URL}/orders`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const ordersData = await getOrdersRes.json();

        if (getOrdersRes.ok && ordersData.length > 0) {
            console.log('✅ Get User Orders successful');
        } else {
            throw new Error('Get User Orders failed');
        }

        console.log('\n🎉 ALL BACKEND TESTS PASSED!');

    } catch (error) {
        console.error('\n❌ TEST FAILED:', error.message);
        process.exit(1);
    }
}

runTests();
