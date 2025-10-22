import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import PostCard from "../thanh_phan/PostCard";
import type { Post } from "../kieu_du_lieu";

export default function PostList({ posts, onDelete }: { posts: Post[]; onDelete: (id: string) => void }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    const key = q.trim().toLowerCase();
    return key ? posts.filter((p) => p.title.toLowerCase().includes(key)) : posts;
  }, [posts, q]);

  return (
    <section>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
        <h2>Bài viết ({filtered.length})</h2>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm theo tiêu đề..." />
        <button onClick={() => navigate("/create")}>✍️ Viết bài mới</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {filtered.map((p) => <PostCard key={p.id} post={p} onDelete={onDelete} />)}
      </div>
    </section>
  );
}export {};
