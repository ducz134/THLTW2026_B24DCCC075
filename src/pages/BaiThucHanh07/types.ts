// types.ts
export interface Tag {
  id: string;
  name: string;
  postCount: number;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  summary: string;
  thumbnail: string;
  tags: Tag[];
  author: {
    name: string;
  };
  createdAt: string;
}