import React, { useState, useEffect } from 'react';
import { Input, Card, Tag as AntTag, Pagination, Row, Col } from 'antd';
import { Link } from 'react-router-dom';
import { Post, Tag } from './types';

// Custom hook cho Debounce
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

const PostDetail: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 300);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [posts, setPosts] = useState<Post[]>([]); // Sẽ fetch từ API

  useEffect(() => {
    // Gọi API fetch dữ liệu dựa trên debouncedSearch, selectedTag và currentPage
    console.log("Fetching data with:", { search: debouncedSearch, tag: selectedTag, page: currentPage });
    // Mock setPosts(...) ở đây
    setPosts([]);
  }, [debouncedSearch, selectedTag, currentPage]);

  return (
    <div style={{ padding: 24 }}>
      <Input.Search
        placeholder="Tìm kiếm bài viết..."
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ width: 300, marginBottom: 20 }}
      />
      
      <Row gutter={[16, 16]}>
        {posts.map((post) => (
          <Col span={8} key={post.id}>
            <Card
              hoverable
              cover={<img alt={post.title} src={post.thumbnail} />}
              actions={[<Link to={`/post/${post.slug}`}>Đọc tiếp</Link>]}
            >
              <Card.Meta title={post.title} description={post.summary} />
              <div style={{ marginTop: 10 }}>
                {post.tags.map((tag: Tag) => (
                  <AntTag
                    key={tag.id}
                    color="blue"
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedTag(tag.name)}
                  >
                    {tag.name}
                  </AntTag>
                ))}
              </div>
              <div style={{ marginTop: 10, fontSize: 12, color: 'gray' }}>
                Bởi {post.author.name} | {post.createdAt}
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Pagination 
        current={currentPage} 
        pageSize={9} 
        total={posts.length} // Tổng số bài viết từ API
        onChange={(page) => setCurrentPage(page)}
        style={{ marginTop: 20, textAlign: 'center' }}
      />
    </div>
  );
};
export default PostDetail;