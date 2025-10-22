import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import type { Post } from "../kieu_du_lieu";
import { formatDate } from "../tien_ich";

export default function PostDetail({
  posts,
  onDelete,
}: {
  posts: Post[];
  onDelete: (id: string) => void;
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <section>
        <p>Không tìm thấy bài viết.</p>
        <button
          onClick={() => navigate(-1)}
          style={{
            padding: "10px 14px",
            borderRadius: 12,
            background: "#f3f4f6",
            border: "1px solid #e5e7eb",
          }}
        >
          ⟵ Quay lại
        </button>
      </section>
    );
  }

  const handleDelete = () => {
    if (confirm("Bạn có chắc muốn xóa bài viết này?")) {
      onDelete(post.id);
      navigate("/");
    }
  };

  return (
    <article>
      {post.thumbnail && (
        <img
          src={post.thumbnail}
          alt={post.title}
          style={{
            width: "100%",
            maxHeight: 420,
            objectFit: "cover",
            borderRadius: 16,
          }}
        />
      )}
      <h1 style={{ marginBottom: 4 }}>{post.title}</h1>
      <div
        style={{
          fontSize: 14,
          color: "#6b7280",
          marginBottom: 12,
        }}
      >
        {post.author} • <time>{formatDate(post.createdAt)}</time> •{" "}
        {post.category}
      </div>
      <p style={{ whiteSpace: "pre-wrap" }}>{post.content}</p>
      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            padding: "10px 14px",
            borderRadius: 12,
            background: "#f3f4f6",
            border: "1px solid #e5e7eb",
          }}
        >
          ⟵ Quay lại
        </button>
        <Link
          to={`/posts/edit/${post.id}`}
          style={{
            padding: "10px 14px",
            borderRadius: 12,
            background: "#111827",
            color: "white",
            border: "1px solid transparent",
            textDecoration: "none",
          }}
        >
          Chỉnh sửa
        </Link>
        <button
          onClick={handleDelete}
          style={{
            padding: "10px 14px",
            borderRadius: 12,
            background: "#fee2e2",
            color: "#991b1b",
            border: "1px solid #fecaca",
          }}
        >
          Xóa bài viết
        </button>
      </div>
    </article>
  );
}
