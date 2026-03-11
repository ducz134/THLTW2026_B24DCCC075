import React, { useState } from 'react';
// Đảm bảo bạn đã lưu file Bài 1 tại đường dẫn này
// Fix import casing to match actual file name
import OanTuTi from '../pages/BaiThucHanh02/Bai1';

const App: React.FC = () => {
  // 0: Trang chủ, 1: Bài 1, 2: Bài 2
  const [activeTab, setActiveTab] = useState<number>(0);

  function tabStyle(isActive: boolean): React.CSSProperties {
    // Determine styles for active/inactive tabs
    return {
      backgroundColor: isActive ? '#007bff' : '#fff',
      color: isActive ? '#fff' : '#000',
      padding: '10px 20px',
      border: 'none',
      cursor: 'pointer',
      borderRadius: '4px'
    };
  }

  return (
    <div style={containerStyle}>
      <header style={headerStyle}>
        <h1>Thực hành 02 - MSSV: [Nhập MSSV của bạn]</h1>
        <p>Hạn nộp: 17h ngày 11/03/2026</p>
      </header>
      
      {/* Thanh Menu điều hướng */}
      <nav style={navStyle}>
        <button 
          onClick={() => setActiveTab(0)} 
          style={tabStyle(activeTab === 0)}
        >
          Trang chủ
        </button>
        <button 
          onClick={() => setActiveTab(1)} 
          style={tabStyle(activeTab === 1)}
        >
          Bài 1: Oẳn Tù Tì
        </button>
        <button 
          onClick={() => setActiveTab(2)} 
          style={tabStyle(activeTab === 2)}
        >
          Bài 2: Quản lý câu hỏi
        </button>
      </nav>

      {/* Nội dung hiển thị */}
      <main style={mainContentStyle}>
        {activeTab === 0 && (
          <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>Chào mừng bạn đến với bài thực hành số 02</h2>
            <p>Chọn một bài tập trên menu để xem kết quả.</p>
          </div>
        )}

        {activeTab === 1 && (
          <div className="fade-in">
            <OanTuTi />
          </div>
        )}

        {activeTab === 2 && (
          <div style={{ padding: '20px', border: '1px dashed #ccc' }}>
            <h3>Bài 2: Hệ thống quản lý ngân hàng câu hỏi</h3>
            <p>Phần này đang được thực hiện...</p>
          </div>
        )}
      </main>

      <footer style={footerStyle}>
        <p>© 2026 - Lớp của thầy Phan Quang Thành</p>
      </footer>
    </div>
  );
};

// --- Hệ thống Styles (CSS-in-JS) ---

const containerStyle: React.CSSProperties = {
  fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
  maxWidth: '900px',
  margin: '0 auto',
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#f9f9f9',
  color: '#333'
};

const headerStyle: React.CSSProperties = {
  padding: '20px',
  backgroundColor: '#282c34',
  color: 'white',
  textAlign: 'center',
  marginBottom: '10px'
};

const navStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  gap: '15px',
  padding: '15px',
  backgroundColor: '#fff',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  position: 'sticky',
  top: 0,
  zIndex: 100
};

const mainContentStyle: React.CSSProperties = {
  flex: 1,
  padding: '20px',
  backgroundColor: '#fff',
  margin: '20px',
  borderRadius: '8px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
};

const footerStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '15px',
  fontSize: '0.9rem',
  color: '#666'
};

export default App;

