import React, { useState } from 'react';


type DataType = 'String' | 'Number' | 'Date';

interface CustomField {
  id: string;
  name: string;
  type: DataType;
}

interface DegreeBook {
  id: string;
  year: number;
  currentCount: number; 
}

interface GraduationDecision {
  id: string;
  decisionNo: string;
  issueDate: string;
  summary: string;
  bookId: string;
  searchCount: number;
}

interface DegreeRecord {
  id: string;
  bookEntryNo: number;
  degreeNo: string;    
  studentId: string;
  fullName: string;
  dob: string;
  decisionId: string;
  customValues: Record<string, any>; 
}

const GraduationApp: React.FC = () => {

  const [books, setBooks] = useState<DegreeBook[]>([]);
  const [, setDecisions] = useState<GraduationDecision[]>([]);
  const [configFields, setConfigFields] = useState<CustomField[]>([]);
  const [degrees] = useState<DegreeRecord[]>([]);


  const [searchParams, setSearchParams] = useState({
    degreeNo: '',
    bookEntryNo: '',
    studentId: '',
    fullName: '',
    dob: ''
  });
  const [searchResults, setSearchResults] = useState<DegreeRecord[]>([]);

 
  const addNewBook = (year: number) => {
    const newBook: DegreeBook = {
      id: Date.now().toString(),
      year,
      currentCount: 0
    };
    setBooks([...books, newBook]);
  };

  const handleSearch = () => {
    const filledParams = Object.values(searchParams).filter(val => val.trim() !== "").length;
    
    if (filledParams < 2) {
      alert("Vui lòng nhập ít nhất 2 tham số để tìm kiếm!");
      return;
    }

    const results = degrees.filter(d => {
      return (
        (!searchParams.degreeNo || d.degreeNo.includes(searchParams.degreeNo)) &&
        (!searchParams.bookEntryNo || d.bookEntryNo.toString() === searchParams.bookEntryNo) &&
        (!searchParams.studentId || d.studentId === searchParams.studentId) &&
        (!searchParams.fullName || d.fullName.toLowerCase().includes(searchParams.fullName.toLowerCase())) &&
        (!searchParams.dob || d.dob === searchParams.dob)
      );
    });

    const uniqueDecisionIds = Array.from(new Set(results.map(r => r.decisionId)));
    setDecisions(prev => prev.map(dec => 
      uniqueDecisionIds.includes(dec.id) ? { ...dec, searchCount: dec.searchCount + 1 } : dec
    ));

    setSearchResults(results);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Quản lý Sổ Văn bằng & Tra cứu</h1>
      <hr />

      {/* Cấu hình trường động */}
      <section>
        <h2>1. Cấu hình phụ lục (Admin)</h2>
        <button onClick={() => setConfigFields([...configFields, { id: Date.now().toString(), name: 'Dân tộc', type: 'String' }])}>
          Thêm trường động mẫu
        </button>
        <ul>
          {configFields.map(f => (
            <li key={f.id}>{f.name} ({f.type})</li>
          ))}
        </ul>
      </section>

      {/* Quản lý Sổ và Quyết định */}
      <section>
        <h2>2. Quản lý Sổ & Quyết định</h2>
        <button onClick={() => addNewBook(2026)}>Mở sổ mới 2026</button>
        <p>Số lượng sổ hiện có: {books.length}</p>
      </section>

      {/* Form Tra cứu */}
      <section style={{ backgroundColor: '#f0f0f0', padding: '15px', borderRadius: '8px' }}>
        <h2>3. Tra cứu văn bằng</h2>
        <div style={{ display: 'grid', gap: '10px' }}>
          <input placeholder="Số hiệu văn bằng" onChange={e => setSearchParams({...searchParams, degreeNo: e.target.value})} />
          <input placeholder="MSV" onChange={e => setSearchParams({...searchParams, studentId: e.target.value})} />
          <input placeholder="Họ tên" onChange={e => setSearchParams({...searchParams, fullName: e.target.value})} />
          <button onClick={handleSearch} style={{ padding: '10px', backgroundColor: '#007bff', color: 'white' }}>Tìm kiếm</button>
        </div>

        {searchResults.length > 0 && (
          <table style={{ marginTop: '20px', width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
            <thead>
              <tr>
                <th>Số vào sổ</th>
                <th>Số hiệu</th>
                <th>Họ tên</th>
                <th>MSV</th>
              </tr>
            </thead>
            <tbody>
              {searchResults.map(res => (
                <tr key={res.id}>
                  <td>{res.bookEntryNo}</td>
                  <td>{res.degreeNo}</td>
                  <td>{res.fullName}</td>
                  <td>{res.studentId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
};

export default GraduationApp;