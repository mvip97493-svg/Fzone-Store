
export interface User {
  username: string;
  isVerified: boolean;
  avatar: string;
}

export interface Reply {
  id: string;
  username: string;
  text: string;
  date: string;
  isVerified: boolean;
  avatar: string;
}

export interface Review {
  id: string;
  username: string;
  rating: number;
  comment: string;
  date: string;
  isVerified: boolean;
  avatar: string;
  replies: Reply[];
}

export interface ChatMessage {
  id: string;
  username: string;
  text: string;
  timestamp: string;
  isVerified: boolean;
  avatar: string;
}

export interface AppStats {
  downloadCount: number;
  averageRating: number;
  totalReviews: number;
}
