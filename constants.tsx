
import { CardData, Feature } from './types';
import { Sword, Zap, Shield, Ghost, Hexagon, User, Layers, Crosshair, Scroll, Trophy, Users, Brain } from 'lucide-react';
import React from 'react';

// Central Hero Card (Yasuo)
export const HERO_CARD: CardData = {
  id: 'c1',
  name: 'YASUO',
  title: 'Kẻ Bất Dung Thứ',
  description: 'Khi tấn công, Làm choáng kẻ địch mạnh nhất.',
  imageUrl: 'https://static.dotgg.gg/riftbound/cards/OGN-259.webp', 
  cost: 5,
  type: 'Legend',
  stats: {
    attack: 5,
    health: 4
  },
  rarity: 'Legendary',
  faction: 'Ionia'
};

export const SETT_CARD: CardData = {
  id: 'fan2',
  name: 'SETT',
  title: 'Đại Ca',
  description: 'Thách đấu. Không thể nhận sát thương khi tấn công.',
  imageUrl: 'https://static.dotgg.gg/riftbound/cards/OGN-240.webp',
  cost: 5,
  type: 'Legend',
  stats: { attack: 4, health: 5 },
  rarity: 'Legendary',
  faction: 'Ionia'
};

export const VOLIBEAR_CARD: CardData = {
  id: 'fan3',
  name: 'VOLIBEAR',
  title: 'Bão Tố Cuồng Nộ',
  description: 'Khi được triệu hồi, gây 2 sát thương cho tất cả kẻ địch.',
  imageUrl: 'https://static.dotgg.gg/riftbound/cards/OGN-249.webp',
  cost: 9,
  type: 'Legend',
  stats: { attack: 10, health: 10 },
  rarity: 'Legendary',
  faction: 'Freljord'
};

// The 3 prominent cards for the Hero Section
export const HERO_DISPLAY_CARDS: CardData[] = [
  SETT_CARD,
  HERO_CARD,
  VOLIBEAR_CARD
];

// Full 12 Card Collection for Features Grid
export const FULL_COLLECTION: CardData[] = [
  HERO_CARD,
  SETT_CARD,
  VOLIBEAR_CARD,
  {
    id: 'fan1',
    name: 'EKKO',
    title: 'Cậu Bé Đảo Lộn Thời Gian',
    description: 'Tấn công: Tạo ra một Dây Cót Thời Gian trên tay.',
    imageUrl: 'https://static.dotgg.gg/riftbound/cards/OGN-110.webp',
    cost: 4,
    type: 'Legend',
    stats: { attack: 4, health: 2 },
    rarity: 'Legendary',
    faction: 'Zaun'
  },
  {
    id: 'fan4',
    name: 'KENNEN',
    title: 'Trái Tim Sấm Sét',
    description: 'Nhanh nhẹn. Tấn công: Triệu hồi Sấm Sét.',
    imageUrl: 'https://static.dotgg.gg/riftbound/cards/OGN-300.webp', 
    cost: 3,
    type: 'Legend',
    stats: { attack: 2, health: 1 },
    rarity: 'Legendary',
    faction: 'Ionia'
  },
  {
    id: 'c100',
    name: 'AHRI',
    title: 'Hồ Ly Chín Đuôi',
    description: 'Nhanh nhẹn. Khi thu về bài phép, tấn công kẻ địch yếu nhất.',
    imageUrl: 'https://static.dotgg.gg/riftbound/cards/OGN-100.webp',
    cost: 2,
    type: 'Legend',
    stats: { attack: 2, health: 2 },
    rarity: 'Legendary',
    faction: 'Ionia'
  },
  {
    id: 'c120',
    name: 'JINX',
    title: 'Khẩu Pháo Nổi Loạn',
    description: 'Nhanh nhẹn. Khi bài trên tay rỗng, Thăng Cấp.',
    imageUrl: 'https://static.dotgg.gg/riftbound/cards/OGN-120.webp',
    cost: 4,
    type: 'Legend',
    stats: { attack: 4, health: 3 },
    rarity: 'Legendary',
    faction: 'Zaun'
  },
  {
    id: 'c145',
    name: 'LUX',
    title: 'Tiểu Thư Ánh Sáng',
    description: 'Khi dùng 6+ năng lượng phép, tạo ra Cầu Vồng Tối Thượng.',
    imageUrl: 'https://static.dotgg.gg/riftbound/cards/OGN-145.webp',
    cost: 6,
    type: 'Legend',
    stats: { attack: 4, health: 5 },
    rarity: 'Legendary',
    faction: 'Demacia'
  },
  {
    id: 'c180',
    name: 'TEEMO',
    title: 'Trinh Sát Nhanh Nhẹn',
    description: 'Không thể bị chặn bởi đơn vị 2+ sức mạnh. Tấn công: Gài 5 Nấm.',
    imageUrl: 'https://static.dotgg.gg/riftbound/cards/OGN-180.webp',
    cost: 1,
    type: 'Legend',
    stats: { attack: 1, health: 1 },
    rarity: 'Legendary',
    faction: 'Bandle City'
  },
  {
    id: 'c210',
    name: 'AKSHAN',
    title: 'Vệ Binh Sa Mạc',
    description: 'Khi đồng minh chết, hồi sinh họ với 1 máu.',
    imageUrl: 'https://static.dotgg.gg/riftbound/cards/OGN-210.webp',
    cost: 2,
    type: 'Legend',
    stats: { attack: 2, health: 2 },
    rarity: 'Rare',
    faction: 'Shurima'
  },
  {
    id: 'c265',
    name: 'ZED',
    title: 'Chúa Tể Bóng Tối',
    description: 'Nhanh nhẹn. Tấn công: Tạo Phân Thân Bóng Tối.',
    imageUrl: 'https://static.dotgg.gg/riftbound/cards/OGN-265.webp',
    cost: 3,
    type: 'Legend',
    stats: { attack: 3, health: 2 },
    rarity: 'Legendary',
    faction: 'Ionia'
  },
  {
    id: 'c267',
    name: 'YONE',
    title: 'Kẻ Về Từ Cõi Chết',
    description: 'Khi triệu hồi: Gây sát thương bằng Sức Mạnh của mình cho một kẻ địch.',
    imageUrl: 'https://static.dotgg.gg/riftbound/cards/OGN-267.webp',
    cost: 7,
    type: 'Legend',
    stats: { attack: 7, health: 6 },
    rarity: 'Legendary',
    faction: 'Ionia'
  }
];

export const FEATURES: Feature[] = [
  {
    id: 'f1',
    title: 'Cơ Chế Cốt Lõi',
    description: 'Kiếm điểm bằng cách kiểm soát Chiến Trường. Người đầu tiên đạt 8 điểm sẽ chiến thắng.',
    icon: <Hexagon className="w-6 h-6 text-amber-400" />
  },
  {
    id: 'f2',
    title: 'Tướng Huyền Thoại',
    description: 'Champion Legend là trái tim của bộ bài. Họ xác định chiến lược chơi của bạn.',
    icon: <User className="w-6 h-6 text-purple-400" />
  },
  {
    id: 'f3',
    title: 'Hệ Thống Runes',
    description: 'Tài nguyên kép độc đáo. Xoay rune để dùng ngay hoặc tích trữ cho sức mạnh lớn hơn.',
    icon: <Layers className="w-6 h-6 text-emerald-400" />
  },
  {
    id: 'f4',
    title: 'Giao Tranh',
    description: 'Sử dụng Sức Mạnh để áp đảo. Kẻ sống sót cuối cùng sẽ giành quyền kiểm soát khu vực.',
    icon: <Crosshair className="w-6 h-6 text-indigo-400" />
  }
];

export interface GameRule {
  title: string;
  content: string;
  icon: React.ReactNode;
}

export const GAME_RULES: GameRule[] = [
  {
    title: "Mục Tiêu Chính",
    content: "Kiếm 8 điểm (hoặc 11 trong chơi đội) để thắng. Điểm được kiếm bằng cách kiểm soát các Battlefield (chiến trường).",
    icon: <Trophy className="w-5 h-5 text-amber-500" />
  },
  {
    title: "Thành Phần Deck",
    content: "Champion Legend (chính), Units (quân), Spells (phép), Gear (trang bị) và Rune Deck (tài nguyên).",
    icon: <Layers className="w-5 h-5 text-blue-500" />
  },
  {
    title: "Cơ Chế Rune",
    content: "Mỗi vòng +2 Rune. Xoay ngang (Tap) để dùng chi phí thường, hoặc Trả lại (Exhaust) để thanh toán chi phí lớn.",
    icon: <Hexagon className="w-5 h-5 text-purple-500" />
  },
  {
    title: "Cơ Chế Chiến Đấu",
    content: "Di chuyển Units đến chiến trường. Bên duy nhất còn sống sót sẽ chiếm chiến trường và ghi điểm.",
    icon: <Sword className="w-5 h-5 text-red-500" />
  },
  {
    title: "Số Người Chơi",
    content: "2-4 người. Một trải nghiệm đối kháng trực tiếp hoặc phối hợp đồng đội.",
    icon: <Users className="w-5 h-5 text-green-500" />
  },
  {
    title: "Độ Khó",
    content: "Dễ học, sâu về chiến thuật. Phù hợp cho cả người mới lẫn cựu binh TCG.",
    icon: <Brain className="w-5 h-5 text-pink-500" />
  }
];
