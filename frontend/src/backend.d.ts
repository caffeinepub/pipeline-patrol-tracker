import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PatrolLog {
    incidents: Array<string>;
    latitude: number;
    villagerTopics: string;
    villagerInteractionCount: bigint;
    additionalNotes: string;
    sarpanchInteractionDetails: string;
    policeInteractionDetails: string;
    longitude: number;
    timestamp: bigint;
    guardId: string;
    unusualActivityType: string;
    unusualActivityDetails: string;
    incidentNotes: string;
}
export interface GuardInfo {
    displayName: string;
    isActive: boolean;
    guardId: string;
}
export interface UserProfile {
    name: string;
    role: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addGuard(guardId: string, displayName: string, passwordHash: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    authenticateGuard(guardId: string, passwordHash: string): Promise<boolean>;
    getAllGuards(): Promise<Array<GuardInfo>>;
    getAllPatrolLogs(): Promise<Array<PatrolLog>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    resetGuardPassword(guardId: string, newPasswordHash: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitPatrolLog(log: PatrolLog): Promise<void>;
    updateGuardDetails(guardId: string, displayName: string): Promise<void>;
    updateGuardStatus(guardId: string, isActive: boolean): Promise<void>;
}
