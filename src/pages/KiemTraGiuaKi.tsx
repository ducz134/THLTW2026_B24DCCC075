import React, { useState, useMemo } from 'react';

// --- BƯỚC 1: ĐỊNH NGHĨA TYPES & ENUMS ---
enum OrderStatus {
  PENDING = 'Chờ xác nhận',
  SHIPPING = 'Đang giao',
  COMPLETED = 'Hoàn thành',
  CANCELLED = 'Hủy',
}

interface Customer {
  id: string;
  name: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
}

interface Order {
  id: string; // Mã đơn hàng
  customerId: string;
  orderDate: string; // YYYY-MM-DD
  productIds: string[];
  totalAmount: number;
  status: OrderStatus;
}

// --- BƯỚC 2: MOCK DATA (DỮ LIỆU MẪU) ---
const CUSTOMERS: Customer[] = [
  { id: 'C001', name: 'Nguyễn Văn A' },
  { id: 'C002', name: 'Trần Thị B' },
  { id: 'C003', name: 'Lê Văn C' },
];

const PRODUCTS: Product[] = [
  { id: 'P001', name: 'Điện thoại iPhone 15', price: 20000000 },
  { id: 'P002', name: 'Tai nghe AirPods Pro', price: 5000000 },
  { id: 'P003', name: 'Ốp lưng', price: 200000 },
  { id: 'P004', name: 'Sạc nhanh 20W', price: 500000 },
];

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD001',
    customerId: 'C001',
    orderDate: '2026-04-10',
    productIds: ['P001', 'P004'],
    totalAmount: 20500000,
    status: OrderStatus.COMPLETED,
  },
  {
    id: 'ORD002',
    customerId: 'C002',
    orderDate: '2026-04-14',
    productIds: ['P002'],
    totalAmount: 5000000,
    status: OrderStatus.PENDING,
  },
];

// --- BƯỚC 3: COMPONENT CHÍNH ---
export default function OrderManagement() {
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'orderDate' | 'totalAmount' | ''>('');

  // State cho Form
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);

  // Form states
  const [formId, setFormId] = useState('');
  const [formCustomerId, setFormCustomerId] = useState('');
  const [formDate, setFormDate] = useState('');
  const [formProductIds, setFormProductIds] = useState<string[]>([]);
  const [formStatus, setFormStatus] = useState<OrderStatus>(OrderStatus.PENDING);
  const [formError, setFormError] = useState('');

  // --- XỬ LÝ DANH SÁCH (Tìm kiếm, Lọc, Sắp xếp) ---
  const displayOrders = useMemo(() => {
    let result = [...orders];

    // 1. Tìm kiếm (Mã đơn hoặc Tên khách hàng)
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter((o) => {
        const customer = CUSTOMERS.find((c) => c.id === o.customerId);
        return (
          o.id.toLowerCase().includes(lowerSearch) ||
          (customer && customer.name.toLowerCase().includes(lowerSearch))
        );
      });
    }

    // 2. Lọc theo trạng thái
    if (filterStatus !== 'ALL') {
      result = result.filter((o) => o.status === filterStatus);
    }

    // 3. Sắp xếp (Ngày đặt hoặc Tổng tiền)
    if (sortBy === 'orderDate') {
      result.sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime());
    } else if (sortBy === 'totalAmount') {
      result.sort((a, b) => b.totalAmount - a.totalAmount);
    }

    return result;
  }, [orders, searchTerm, filterStatus, sortBy]);

  // --- XỬ LÝ HỦY ĐƠN HÀNG ---
  const handleCancelOrder = (orderId: string) => {
    const orderToCancel = orders.find((o) => o.id === orderId);
    
    // Điều kiện hủy
    if (orderToCancel?.status !== OrderStatus.PENDING) {
      alert('Chỉ được phép hủy đơn hàng ở trạng thái "Chờ xác nhận"!');
      return;
    }

    // Hiển thị cảnh báo trước khi hủy
    if (window.confirm('Bạn có chắc chắn muốn hủy đơn hàng này không?')) {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: OrderStatus.CANCELLED } : o))
      );
    }
  };

  // --- XỬ LÝ FORM ---
  const openAddForm = () => {
    setEditingOrder(null);
    setFormId('');
    setFormCustomerId('');
    setFormDate(new Date().toISOString().split('T')[0]); // Ngày hiện tại
    setFormProductIds([]);
    setFormStatus(OrderStatus.PENDING);
    setFormError('');
    setIsFormOpen(true);
  };

  const openEditForm = (order: Order) => {
    setEditingOrder(order);
    setFormId(order.id);
    setFormCustomerId(order.customerId);
    setFormDate(order.orderDate);
    setFormProductIds(order.productIds);
    setFormStatus(order.status);
    setFormError('');
    setIsFormOpen(true);
  };

  const handleProductToggle = (productId: string) => {
    setFormProductIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  // Tính tổng tiền tự động
  const calculatedTotal = useMemo(() => {
    return formProductIds.reduce((sum, pId) => {
      const product = PRODUCTS.find((p) => p.id === pId);
      return sum + (product ? product.price : 0);
    }, 0);
  }, [formProductIds]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Kiểm tra dữ liệu rỗng
    if (!formId || !formCustomerId || !formDate || formProductIds.length === 0) {
      setFormError('Vui lòng điền đầy đủ thông tin và chọn ít nhất 1 sản phẩm.');
      return;
    }

    // Kiểm tra trùng mã (nếu là thêm mới)
    if (!editingOrder && orders.some((o) => o.id === formId)) {
      setFormError('Mã đơn hàng đã tồn tại. Vui lòng nhập mã khác.');
      return;
    }

    const newOrder: Order = {
      id: formId,
      customerId: formCustomerId,
      orderDate: formDate,
      productIds: formProductIds,
      totalAmount: calculatedTotal,
      status: formStatus,
    };

    if (editingOrder) {
      setOrders((prev) => prev.map((o) => (o.id === editingOrder.id ? newOrder : o)));
    } else {
      setOrders((prev) => [...prev, newOrder]);
    }

    setIsFormOpen(false);
  };

  const getCustomerName = (cId: string) => CUSTOMERS.find((c) => c.id === cId)?.name || 'Unknown';

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>QUẢN LÝ ĐƠN HÀNG</h1>

      {/* THANH CÔNG CỤ: TÌM KIẾM, LỌC, SẮP XẾP */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Tìm theo mã đơn hoặc tên KH..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '8px', minWidth: '250px' }}
        />

        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={{ padding: '8px' }}>
          <option value="ALL">Tất cả trạng thái</option>
          {Object.values(OrderStatus).map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} style={{ padding: '8px' }}>
          <option value="">Sắp xếp mặc định</option>
          <option value="orderDate">Sắp xếp theo Ngày đặt (Mới nhất)</option>
          <option value="totalAmount">Sắp xếp theo Tổng tiền (Cao nhất)</option>
        </select>

        <button onClick={openAddForm} style={{ padding: '8px 16px', background: 'blue', color: 'white', cursor: 'pointer' }}>
          + Thêm đơn hàng
        </button>
      </div>

      {/* DANH SÁCH ĐƠN HÀNG */}
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', border: '1px solid black' }} cellPadding={10}>
        <thead>
          <tr style={{ background: '#f4f4f4' }}>
            <th>Mã ĐH</th>
            <th>Khách hàng</th>
            <th>Ngày đặt</th>
            <th>Tổng tiền</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {displayOrders.length > 0 ? (
            displayOrders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{getCustomerName(order.customerId)}</td>
                <td>{order.orderDate}</td>
                <td>{order.totalAmount.toLocaleString()} VNĐ</td>
                <td>
                  <strong style={{
                    color: order.status === OrderStatus.PENDING ? 'orange' :
                           order.status === OrderStatus.COMPLETED ? 'green' :
                           order.status === OrderStatus.CANCELLED ? 'red' : 'blue'
                  }}>
                    {order.status}
                  </strong>
                </td>
                <td>
                  <button onClick={() => openEditForm(order)} style={{ marginRight: '10px' }}>
                    Sửa
                  </button>
                  {order.status === OrderStatus.PENDING && (
                    <button onClick={() => handleCancelOrder(order.id)} style={{ color: 'red' }}>
                      Hủy đơn
                    </button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} style={{ textAlign: 'center' }}>Không tìm thấy đơn hàng nào.</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* FORM THÊM/SỬA ĐƠN HÀNG */}
      {isFormOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center'
        }}>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', width: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
            <h2>{editingOrder ? 'Chỉnh sửa Đơn hàng' : 'Thêm Đơn hàng Mới'}</h2>
            
            {formError && <p style={{ color: 'red' }}>{formError}</p>}

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '10px' }}>
                <label>Mã đơn hàng:</label><br/>
                <input
                  type="text"
                  value={formId}
                  onChange={(e) => setFormId(e.target.value)}
                  disabled={!!editingOrder} // Không cho sửa ID nếu đang Edit
                  style={{ width: '100%', padding: '8px' }}
                />
              </div>

              <div style={{ marginBottom: '10px' }}>
                <label>Khách hàng:</label><br/>
                <select value={formCustomerId} onChange={(e) => setFormCustomerId(e.target.value)} style={{ width: '100%', padding: '8px' }}>
                  <option value="">-- Chọn khách hàng --</option>
                  {CUSTOMERS.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: '10px' }}>
                <label>Ngày đặt:</label><br/>
                <input type="date" value={formDate} onChange={(e) => setFormDate(e.target.value)} style={{ width: '100%', padding: '8px' }} />
              </div>

              <div style={{ marginBottom: '10px' }}>
                <label>Sản phẩm (Chọn nhiều):</label><br/>
                <div style={{ border: '1px solid #ccc', padding: '10px', maxHeight: '150px', overflowY: 'auto' }}>
                  {PRODUCTS.map((p) => (
                    <div key={p.id}>
                      <label>
                        <input
                          type="checkbox"
                          checked={formProductIds.includes(p.id)}
                          onChange={() => handleProductToggle(p.id)}
                        />
                        {p.name} - {p.price.toLocaleString()} VNĐ
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: '10px' }}>
                <strong>Tổng tiền (Tự động tính): {calculatedTotal.toLocaleString()} VNĐ</strong>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label>Trạng thái:</label><br/>
                <select value={formStatus} onChange={(e) => setFormStatus(e.target.value as OrderStatus)} style={{ width: '100%', padding: '8px' }}>
                  {Object.values(OrderStatus).map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button type="button" onClick={() => setIsFormOpen(false)} style={{ padding: '8px 16px' }}>Đóng</button>
                <button type="submit" style={{ padding: '8px 16px', background: 'green', color: 'white' }}>Lưu</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}