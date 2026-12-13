export interface ProjectItem {
    id: string;
    num: string;
    name: string;
    title: string;
    category: string;
    liveUrl: string;
    displayUrl: string;
    githubUrl: string;
    mobileImg: string;
    desktopImg: string;
    desktopFullImg?: string;
    tags: string[];
    colorBox?: string;
    description: string;
    problem?: string;
    solution?: string;
    architecture?: string[];
}
export interface ArticleItem {
    id: string;
    index: string;
    date: string;
    category: string;
    categoryKey: 'all' | 'research-paper' | 'feature' | 'essay' | 'short-story' | 'poem';
    readTime: string;
    language: 'Arabic' | 'English';
    pageCount?: number;
    pdf?: string;
    title: string;
    titleHtml?: string;
    titleEn?: string;
    excerpt: string;
    content: string;
}
export interface ContactMessageDto {
    name: string;
    email: string;
    message: string;
    subject?: string;
}
export interface ContactMessage extends ContactMessageDto {
    id: string;
    createdAt: string;
}
export interface DinoScoreDto {
    playerName?: string;
    score: number;
}
export interface DinoScoreRecord {
    id: string;
    playerName: string;
    score: number;
    createdAt: string;
}
export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
    timestamp: string;
}
