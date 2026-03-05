import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Project {
    url: null;
    title: string;
    tags: Array<string>;
    description: string;
}
export interface Profile {
    bio: string;
    title: string;
    workEmail: string;
    name: string;
    skills: Array<string>;
}
export interface backendInterface {
    getAllProjects(): Promise<Array<Project>>;
    getProfile(): Promise<Profile>;
    searchProjectsByTag(term: string): Promise<Array<Project>>;
    searchProjectsByTitle(term: string): Promise<Array<Project>>;
}
