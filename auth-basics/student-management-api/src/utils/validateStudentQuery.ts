import type { Request } from "express";
import type { StudentQuery } from "../types/studentQueryTypes.js";
import { departments, levels } from "../types/userTypes.js";
import CustomError from "./CustomError.js";

function positiveInteger(value: unknown, fallback: number, maximum: number) {
    if (value === undefined) return fallback;
    if (typeof value !== "string" || !/^[1-9]\d*$/.test(value) || Number(value) > maximum) {
        throw new CustomError("Expected a whole number from 1 to " + maximum, 400);
    }
    return Number(value);
}

export function validateStudentQuery(raw: Request["query"]): StudentQuery {
    const allowed = ["department", "level", "search", "sortBy", "order", "page", "limit"];
    for (const key of Object.keys(raw)) {
        if (!allowed.includes(key) || typeof raw[key] !== "string") {
            throw new CustomError("Unknown or repeated query parameter", 400);
        }
    }

    const query: StudentQuery = {};
    const { department, level, search, sortBy, order } = raw;
    if (typeof department === "string") {
        if (!departments.includes(department.trim())) throw new CustomError("Invalid department", 400);
        query.department = department.trim();
    }
    if (typeof level === "string") {
        if (!levels.map(String).includes(level)) throw new CustomError("Invalid level", 400);
        query.level = Number(level);
    }
    if (typeof search === "string") {
        if (!search.trim() || search.trim().length > 100) throw new CustomError("Use 1 to 100 search characters", 400);
        query.search = search.trim();
    }
    if (sortBy !== undefined && sortBy !== "name" && sortBy !== "email" &&
        sortBy !== "department" && sortBy !== "level" && sortBy !== "createdAt") throw new CustomError("Invalid sort field", 400);
    if (order !== undefined && order !== "asc" && order !== "desc") {
        throw new CustomError("Use asc or desc", 400);
    }
    query.sortBy = sortBy ?? "createdAt";
    query.order = order ?? "desc";
    query.page = positiveInteger(raw.page, 1, 100000);
    query.limit = positiveInteger(raw.limit, 10, 100);
    return query;
}
