import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Account {
    user: Principal;
    scheduledPosts: bigint;
    niches: Array<string>;
    viewsDelivered: bigint;
}
export interface Signup {
    email: string;
    timestamp: bigint;
}
export interface PlatformStats {
    totalViews: bigint;
    totalChannels: bigint;
    totalVideos: bigint;
}
export interface Niche {
    videoCount: bigint;
    name: string;
    description: string;
    clickCount: bigint;
    viewCount: bigint;
    viralScore: number;
    category: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addNiche(niche: Niche): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAccount(user: Principal): Promise<Account | null>;
    getAllNiches(): Promise<Array<Niche>>;
    getCallerAccount(): Promise<Account | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getPlatformStats(): Promise<PlatformStats>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getWaitlist(): Promise<Array<Signup> | null>;
    getWaitlistCount(): Promise<bigint>;
    isCallerAdmin(): Promise<boolean>;
    recordSignup(email: string): Promise<boolean>;
    saveAccount(account: Account): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateNiche(niche: Niche): Promise<void>;
}
