"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getPosts, type Post } from "@/lib/storage";

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);

  // 画面が表示されたときに1回だけ実行する
  useEffect(() => {
    // localStorage（ブラウザのメモ帳）からデータを取得して、画面にセットします
    setPosts(getPosts());
  }, []);

  return (
    <main style={{ maxWidth: "600px", margin: "0 auto", padding: "20px", fontFamily: "sans-serif" }}>
      {/* ヘッダー部分 */}
      <header style={{ borderBottom: "2px solid #f3f4f6", paddingBottom: "10px", marginBottom: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1 style={{ fontSize: "28px", fontWeight: "bold", color: "#eab308", margin: 0 }}>
              ラーメンレコ 🍜
            </h1>
            <p style={{ color: "#6b7280", fontSize: "14px", marginTop: "5px" }}>
              みんなが食べたラーメンの感想を記録・共有する場所です
            </p>
          </div>
          <Link
            href="/new"
            style={{
              padding: "10px 16px",
              backgroundColor: "#eab308",
              color: "#ffffff",
              borderRadius: "6px",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: "14px",
            }}
          >
            新規投稿 📝
          </Link>
        </div>
      </header>

      {/* タイムライン（投稿一覧） */}
      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {posts.length === 0 ? (
          <p style={{ color: "#9ca3af", textAlign: "center", marginTop: "20px" }}>
            まだラーメンの投稿がありません。最初の一杯を投稿してみましょう！
          </p>
        ) : (
          posts.map((post) => (
            <div
              key={post.id}
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                padding: "15px",
                backgroundColor: "#ffffff",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
              }}
            >
              {/* 投稿者情報 */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontWeight: "bold", color: "#374151" }}>{post.author}</span>
                  {post.price !== undefined && (
                    <span style={{ fontSize: "12px", fontWeight: "bold", color: "#b45309", backgroundColor: "#fef3c7", padding: "2px 6px", borderRadius: "4px" }}>
                      {post.price.toLocaleString()}円
                    </span>
                  )}
                </div>
                <span style={{ fontSize: "12px", color: "#9ca3af" }}>{post.createdAt}</span>
              </div>

              {/* 料理の写真 */}
              {post.imageUrl && !post.imageUrl.endsWith(".svg") && (
                <img
                  src={post.imageUrl}
                  alt={`${post.author}さんの投稿写真`}
                  style={{
                    width: "100%",
                    maxHeight: "300px",
                    objectFit: "cover",
                    borderRadius: "6px",
                    marginBottom: "12px",
                  }}
                />
              )}
              
              {/* 投稿の本文 */}
              <p style={{ color: "#4b5563", lineHeight: "1.5", margin: "0 0 12px 0", whiteSpace: "pre-wrap" }}>
                {post.text}
              </p>

              {/* お店の地図 */}
              {post.address && (
                <div style={{ marginBottom: "12px", borderTop: "1px dashed #e5e7eb", paddingTop: "12px" }}>
                  <span style={{ fontSize: "14px", fontWeight: "bold", color: "#4b5563", display: "block", marginBottom: "8px" }}>
                    📍 お店の場所: {post.address}
                  </span>
                  <iframe
                    title="Google Map"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(post.address)}&output=embed`}
                    style={{
                      width: "100%",
                      height: "200px",
                      border: "none",
                      borderRadius: "6px",
                    }}
                    loading="lazy"
                  />
                </div>
              )}

              {/* いいねボタン（表示だけ） */}
              <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <span style={{ cursor: "pointer", fontSize: "16px" }}>❤️</span>
                <span style={{ fontSize: "14px", color: "#4b5563" }}>{post.likes}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}


