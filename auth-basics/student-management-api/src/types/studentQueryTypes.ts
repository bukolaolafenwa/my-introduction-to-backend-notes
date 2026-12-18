export interface StudentQuery {
    department?: string;
    level?: number;
    search?: string;
    sortBy?: "name" | "email" | "department" | "level" | "createdAt";
    order?: "asc" | "desc";
    page?: number;
    limit?: number;
}
