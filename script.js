// Câu 1: Khai báo constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2: Khởi tạo mảng products (ít nhất 6 sản phẩm, 2+ danh mục)
const products = [
    new Product(1, "iPhone 15 Pro Max", 35000000, 10, "Electronics", true),
    new Product(2, "Samsung Galaxy S24", 25000000, 15, "Electronics", true),
    new Product(3, "Tai nghe AirPods Pro", 6000000, 20, "Accessories", true),
    new Product(4, "Ốp lưng iPhone", 500000, 0, "Accessories", false),
    new Product(5, "Laptop Dell XPS 15", 45000000, 5, "Electronics", true),
    new Product(6, "Chuột không dây Logitech", 1200000, 30, "Accessories", true),
    new Product(7, "Bàn phím cơ", 3500000, 12, "Accessories", true),
    new Product(8, "MacBook Pro M3", 55000000, 3, "Electronics", true)
];

// Hàm hiển thị kết quả
function displayResult(elementId, content) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = content;
    }
}

// Hàm format số tiền
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN').format(amount) + ' VNĐ';
}

// Câu 2: Hiển thị mảng products
function displayProducts() {
    let html = '';
    products.forEach(product => {
        html += `<p><strong>${product.name}</strong> - ID: ${product.id} - Giá: ${formatCurrency(product.price)} - Số lượng: ${product.quantity} - Danh mục: ${product.category} - ${product.isAvailable ? 'Đang bán' : 'Ngừng bán'}</p>`;
    });
    displayResult('result2', html);
}

// Câu 3: Tạo mảng mới chỉ chứa name và price
function displayNamePriceArray() {
    const namePriceArray = products.map(product => ({
        name: product.name,
        price: product.price
    }));
    
    let html = '';
    namePriceArray.forEach(item => {
        html += `<p><strong>${item.name}</strong>: ${formatCurrency(item.price)}</p>`;
    });
    html += `<p>Mảng có ${namePriceArray.length} phần tử</p>`;
    displayResult('result3', html);
}

// Câu 4: Lọc sản phẩm còn hàng (quantity > 0)
function displayInStockProducts() {
    const inStockProducts = products.filter(product => product.quantity > 0);
    
    let html = '';
    inStockProducts.forEach(product => {
        html += `<p><strong>${product.name}</strong> - Số lượng: ${product.quantity} - Giá: ${formatCurrency(product.price)} - Danh mục: ${product.category}</p>`;
    });
    html += `<p><strong>Tổng cộng: ${inStockProducts.length} sản phẩm còn hàng</strong></p>`;
    displayResult('result4', html);
}

// Câu 5: Kiểm tra có sản phẩm giá > 30,000,000
function checkExpensiveProducts() {
    const hasExpensiveProduct = products.some(product => product.price > 30000000);
    const expensiveProducts = products.filter(product => product.price > 30000000);
    
    let html = `<p><strong>${hasExpensiveProduct ? 'CÓ' : 'KHÔNG'}</strong></p>`;
    
    if (hasExpensiveProduct) {
        html += '<p>Các sản phẩm có giá > 30,000,000:</p>';
        html += '<ul>';
        expensiveProducts.forEach(product => {
            html += `<li><strong>${product.name}</strong>: ${formatCurrency(product.price)}</li>`;
        });
        html += '</ul>';
    }
    
    displayResult('result5', html);
}

// Câu 6: Kiểm tra tất cả Accessories đang bán
function checkAccessoriesAvailable() {
    const accessories = products.filter(product => product.category === "Accessories");
    const allAvailable = accessories.every(product => product.isAvailable === true);
    
    let html = `<p><strong>${allAvailable ? 'CÓ - Tất cả đang bán' : 'KHÔNG - Có sản phẩm ngừng bán'}</strong></p>`;
    
    html += '<p>Danh sách Accessories:</p>';
    html += '<ul>';
    accessories.forEach(product => {
        html += `<li><strong>${product.name}</strong>: ${product.isAvailable ? 'Đang bán' : 'Ngừng bán'}</li>`;
    });
    html += '</ul>';
    
    displayResult('result6', html);
}

// Câu 7: Tính tổng giá trị kho hàng
function calculateTotalInventory() {
    const totalValue = products.reduce((sum, product) => {
        return sum + (product.price * product.quantity);
    }, 0);
    
    let html = `<p><strong>Tổng giá trị kho hàng: ${formatCurrency(totalValue)}</strong></p>`;
    html += '<p>Chi tiết tính toán:</p>';
    html += '<ul>';
    products.forEach(product => {
        const value = product.price * product.quantity;
        html += `<li><strong>${product.name}</strong>: ${formatCurrency(product.price)} × ${product.quantity} = ${formatCurrency(value)}</li>`;
    });
    html += '</ul>';
    
    displayResult('result7', html);
}

// Câu 8: Duyệt bằng for...of
function displayForOfLoop() {
    let html = '';
    for (const product of products) {
        const status = product.isAvailable ? 'Đang bán' : 'Ngừng bán';
        html += `<p>${product.name} - ${product.category} - ${status}</p>`;
    }
    displayResult('result8', html);
}

// Câu 9: Duyệt bằng for...in
function displayForInLoop() {
    // Lấy sản phẩm đầu tiên làm ví dụ
    const sampleProduct = products[0];
    
    let html = '<p><strong>Ví dụ với sản phẩm: ' + sampleProduct.name + '</strong></p>';
    html += '<p><strong>Tên thuộc tính:</strong></p><ul>';
    for (const key in sampleProduct) {
        html += `<li>${key}</li>`;
    }
    html += '</ul>';
    
    html += '<p><strong>Giá trị tương ứng:</strong></p><ul>';
    for (const key in sampleProduct) {
        let value = sampleProduct[key];
        if (typeof value === 'boolean') {
            value = value ? 'true' : 'false';
        } else if (typeof value === 'number' && key === 'price') {
            value = formatCurrency(value);
        }
        html += `<li>${key}: ${value}</li>`;
    }
    html += '</ul>';
    
    displayResult('result9', html);
}

// Câu 10: Danh sách tên sản phẩm đang bán và còn hàng
function displayAvailableInStockProducts() {
    const availableInStock = products
        .filter(product => product.isAvailable === true && product.quantity > 0)
        .map(product => product.name);
    
    let html = `<p><strong>Tổng cộng: ${availableInStock.length} sản phẩm</strong></p>`;
    html += '<ul>';
    availableInStock.forEach(name => {
        html += `<li>${name}</li>`;
    });
    html += '</ul>';
    
    displayResult('result10', html);
}

// Chạy tất cả các hàm khi trang được tải
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    displayNamePriceArray();
    displayInStockProducts();
    checkExpensiveProducts();
    checkAccessoriesAvailable();
    calculateTotalInventory();
    displayForOfLoop();
    displayForInLoop();
    displayAvailableInStockProducts();
});

