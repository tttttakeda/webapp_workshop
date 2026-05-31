"use client";

import Link from "next/link";
import { useState } from "react";
import { addPost } from "@/lib/storage";

export default function NewPost() {
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageFileName, setImageFileName] = useState("");
  const [imageError, setImageError] = useState("");
  const [address, setAddress] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (imageError) {
      return;
    }
    // localStorage（ブラウザのメモ帳）に保存します
    // priceが入力されていれば数値に変換して渡します
    addPost(
      author,
      text,
      imageUrl,
      address,
      price ? Number(price) : undefined
    );
    // トップページに戻ります
    window.location.href = "/";
  };

  // ファイル入力の処理: JPEG/PNG/WebP のみ許可、SVGは受け付けない
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImageError("");
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (file.type === "image/svg+xml" || file.name.toLowerCase().endsWith(".svg")) {
      setImageError("SVG形式の画像はアップロードできません。写真（jpg/png/webp）を選択してください。");
      return;
    }
    if (!allowed.includes(file.type)) {
      setImageError("対応している画像形式は jpg / png / webp のみです。");
      return;
    }

    setImageFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setImageUrl(result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <main style={{ maxWidth: "600px", margin: "0 auto", padding: "20px", fontFamily: "sans-serif" }}>
      {/* ヘッダー部分 */}
      <header style={{ borderBottom: "2px solid #f3f4f6", paddingBottom: "10px", marginBottom: "20px" }}>
        <h1 style={{ fontSize: "24px", fontWeight: "bold", color: "#eab308", margin: 0 }}>
          ラーメンの感想を共有する 🍜
        </h1>
      </header>

      {/* 投稿フォーム */}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {/* お名前入力欄 */}
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label htmlFor="author" style={{ fontWeight: "bold", color: "#374151", fontSize: "14px" }}>
            お名前
          </label>
          <input
            type="text"
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="例: たろう"
            required
            style={{
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
              fontSize: "16px",
            }}
          />
        </div>

        {/* 本文入力欄 */}
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label htmlFor="text" style={{ fontWeight: "bold", color: "#374151", fontSize: "14px" }}>
            お店の紹介・おすすめメニュー
          </label>
          <textarea
            id="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="例: 駅前の人気店で食べた特製醤油ラーメンが最高でした。スープが濃厚で麺との相性も抜群でした！"
            required
            rows={5}
            style={{
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
              fontSize: "16px",
              resize: "vertical",
            }}
          />
        </div>

        {/* ラーメン写真のアップロード */}
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label htmlFor="imageFile" style={{ fontWeight: "bold", color: "#374151", fontSize: "14px" }}>
            ラーメンの写真（任意）
          </label>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            id="imageFile"
            onChange={handleFileChange}
            style={{
              padding: "6px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
              fontSize: "14px",
            }}
          />
          <div style={{ fontSize: "13px", color: "#6b7280" }}>
            ファイルで写真をアップロードしてください（jpg/png/webp）。SVGは受け付けません。
          </div>
          {imageFileName && (
            <div style={{ fontSize: "13px", color: "#374151" }}>選択中: {imageFileName}</div>
          )}
          {imageError && (
            <div style={{ fontSize: "13px", color: "#b91c1c" }}>{imageError}</div>
          )}
          {imageUrl && (
            <img src={imageUrl} alt="プレビュー" style={{ width: "100%", marginTop: "8px", borderRadius: "6px" }} />
          )}
        </div>

        {/* 住所・場所入力欄 */}
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label htmlFor="address" style={{ fontWeight: "bold", color: "#374151", fontSize: "14px" }}>
            お店の住所・場所（任意）
          </label>
          <input
            type="text"
            id="address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="例: 東京都渋谷区神南1-19-11（駅名でも可）"
            style={{
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
              fontSize: "16px",
            }}
          />
        </div>

        {/* 値段入力欄 */}
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label htmlFor="price" style={{ fontWeight: "bold", color: "#374151", fontSize: "14px" }}>
            商品の値段（任意）
          </label>
          <input
            type="number"
            id="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="例: 900 (数値で入力、任意)"
            style={{
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
              fontSize: "16px",
            }}
          />
        </div>

        {/* ボタン類 */}
        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          <button
            type="submit"
            style={{
              flex: 1,
              padding: "12px",
              backgroundColor: "#eab308",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            投稿する
          </button>
          
          <Link
            href="/"
            style={{
              padding: "12px 20px",
              backgroundColor: "#f3f4f6",
              color: "#475569",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "16px",
              textAlign: "center",
            }}
          >
            戻る
          </Link>
        </div>
      </form>
    </main>
  );
}
