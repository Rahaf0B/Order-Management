export interface Pagination<T> {
    orders: T[],
    totalItems: number,
    totalPages: number
    currentPage: number,
    pageSize: number
}
