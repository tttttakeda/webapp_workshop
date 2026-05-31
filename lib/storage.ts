export type Post = {
  id: string;
  author: string;
  text: string;
  createdAt: string;
  likes: number;
  imageUrl?: string;
  address?: string;
  price?: number; // 値段（任意）
};

const STORAGE_KEY = "mogureco_posts";

const DEFAULT_IMAGE_URLS = [
  "https://images.unsplash.com/photo-1510626176961-4b4dd8ce01e3?w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1553621042-f6e147245754?w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1532634726-8b9fb998fcbf?w=1000&auto=format&fit=crop",
];

// サンプルの初期データ：ラーメン投稿のみを用意します。
const DEFAULT_POSTS: Post[] = [
  {
    id: "1",
    author: "たろう",
    text: "駅前の『麺屋さくら』の特製醤油ラーメン。スープに深いコクがあり麺とよく絡みます。チャーシューがとろける！",
    createdAt: "2026/05/31 12:00",
    likes: 5,
    imageUrl: DEFAULT_IMAGE_URLS[0],
    address: "渋谷駅",
    price: 980,
  },
  {
    id: "2",
    author: "はなこ",
    text: "『らぁ麺花月』の塩ラーメン。透明感のあるスープに旨味がぎゅっと詰まっていて、柚子の香りがアクセントでした。",
    createdAt: "2026/05/31 13:30",
    likes: 8,
    imageUrl: DEFAULT_IMAGE_URLS[1],
    address: "自由が丘駅",
    price: 850,
  },
  {
    id: "3",
    author: "けんた",
    text: "『ガッツ麺』の豚骨ラーメン。濃厚なスープと太めのストレート麺が食べ応え十分で、替え玉したくなる一杯。",
    createdAt: "2026/05/31 14:10",
    likes: 12,
    imageUrl: DEFAULT_IMAGE_URLS[2],
    address: "広尾駅",
    price: 1050,
  },
  {
    id: "4",
    author: "さくら",
    text: "『カレーラーメン屋 みどり』の辛味噌ラーメン。スパイシーであと引く味、太めの縮れ麺によく合います。",
    createdAt: "2026/05/31 14:20",
    likes: 10,
    imageUrl: DEFAULT_IMAGE_URLS[3],
    address: "下北沢駅",
    price: 1150,
  },
];

// 投稿の一覧を読み込む関数
export function getPosts(): Post[] {
  if (typeof window === "undefined") {
    return DEFAULT_POSTS;
  }
  
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    savePosts(DEFAULT_POSTS);
    return DEFAULT_POSTS;
  }
  
  try {
    const posts: Post[] = JSON.parse(data);
    const defaultImageMap = new Map(DEFAULT_POSTS.map((post) => [post.id, post.imageUrl]));
    let updated = false;

    const newPosts = posts.map((post) => {
      const hasValidImage = typeof post.imageUrl === "string" && post.imageUrl.trim() !== "" && !post.imageUrl.toLowerCase().endsWith(".svg");
      const defaultImage = defaultImageMap.get(post.id);

      if (!hasValidImage && defaultImage) {
        updated = true;
        return {
          ...post,
          imageUrl: defaultImage,
        };
      }
      return post;
    });

    if (updated) {
      savePosts(newPosts);
    }

    return newPosts;
  } catch (error) {
    return DEFAULT_POSTS;
  }
}

// 投稿の一覧を保存する関数
export function savePosts(posts: Post[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

// 新しい投稿を追加する関数
export function addPost(
  author: string,
  text: string,
  imageUrl?: string,
  address?: string,
  price?: number
): Post[] {
  const posts = getPosts();
  
  const now = new Date();
  const formattedDate = now.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }) + " " + now.toLocaleTimeString("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const newPost: Post = {
    id: Date.now().toString(),
    author,
    text,
    createdAt: formattedDate,
    likes: 0,
    imageUrl: imageUrl || undefined,
    address: address || undefined,
    price: price !== undefined && price !== null ? price : undefined,
  };
  
  const updatedPosts = [newPost, ...posts];
  savePosts(updatedPosts);
  return updatedPosts;
}
