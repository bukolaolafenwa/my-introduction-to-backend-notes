import type { StudentQuery } from "../types/studentQueryTypes.js";

export function buildStudentFilter(query: StudentQuery) {
    const filter: {
        role: "student";
        department?: string;
        level?: number;
        $or?: Array<{ name: RegExp } | { email: RegExp }>;
    } = { role: "student" };

    if (query.department) filter.department = query.department;
    if (query.level) filter.level = query.level;

    if (query.search) {
        const escaped = query.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const pattern = new RegExp(escaped, "i");
        filter.$or = [{ name: pattern }, { email: pattern }];
    }
    return filter;
}

export function buildStudentSort(query: StudentQuery) {
    const field = query.sortBy ?? "createdAt";
    const direction = query.order === "asc" ? 1 : -1;
    const sort: Record<string, 1 | -1> = { [field]: direction, _id: direction };
    return sort;
}
