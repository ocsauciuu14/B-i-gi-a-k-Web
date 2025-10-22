import React, { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Category, Post } from "../kieu_du_lieu";

export type PostFormMode = "create" | "edit";

export default function PostForm({
  mode,
  onCreate,
  onUpdate,
  getById,
}: {
  mode: PostFormMode;
  onCreate: (p: Omit<Post, "id" | "createdAt">) => void;
  onUpdate: (id: string, changes: Partial<Post>) => void;
  getById: (id: string) => Post | undefined;
}) {
  const navigate = useNavigate();
  const { id } = useParams();
  const editing = mode === "edit";
  const found = editing ? getById(id || "") : undefined;

  const [title, setTitle] = useState(found?.title ?? "");
  const [author, setAuthor] = useState(found?.author ?? "");
  const [thumbnail, setThumbnail] = useState(found?.thumbnail ?? "");
  const [content, setContent] = useState(found?.content ?? "");
  const [category, setCategory] = useState<Category>(
    found?.category ?? "Công nghệ"
  );

  const errors = useMemo(() => {
    const e: Partial<Record<"title" | "author" | "content", string>> = {};
    if (title.trim().length < 10) e.title = "Tiêu đề ít nhất 10 ký tự";
    if (author.trim().length < 3) e.author = "Tác giả ít nhất 3 ký tự";
    if (
