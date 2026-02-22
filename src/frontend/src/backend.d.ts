import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AttendanceRecord {
    status: string;
    date: string;
    rollNumber: string;
}
export interface Student {
    branch: string;
    name: string;
    mobileNumber: string;
    rollNumber: string;
    personalDetails: string;
    studentClass: string;
}
export interface backendInterface {
    addStudent(name: string, mobileNumber: string, rollNumber: string, personalDetails: string, studentClass: string, branch: string): Promise<void>;
    getAttendanceRecords(rollNumber: string): Promise<Array<AttendanceRecord>>;
    getStudent(rollNumber: string): Promise<Student>;
    recordAttendance(rollNumber: string, date: string, status: string): Promise<void>;
}
