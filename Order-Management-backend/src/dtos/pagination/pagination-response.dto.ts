export class PaginationResponseDto<T> {
  // The items for the current page.
  data!: T[];

  // Total number of items across all pages.
  totalItems!: number;

  // Total number of pages available given `totalItems` and `pageSize`.
  totalPages!: number;

  // The current page number.
  currentPage!: number;

  // Number of items returned per page.
  pageSize!: number;

  // Allows initializing the DTO with a partial object, making construction flexible.
  constructor(init?: Partial<PaginationResponseDto<T>>) {
    Object.assign(this, init);
  }

  /**
   * Maps the items in the current page (`data`) to another type while
   * preserving the pagination metadata (totalItems, totalPages, etc.).
   *
   * @param mapper - Function used to transform each item of type T to type U.
   * @returns A new `PaginationResponseDto` with mapped data of type U.
   */
  transform<U>(mapper: (item: T) => U): PaginationResponseDto<U> {
    const mappedData = this.data.map(mapper);
    return new PaginationResponseDto<U>({
      data: mappedData,
      totalItems: this.totalItems,
      totalPages: this.totalPages,
      currentPage: this.currentPage,
      pageSize: this.pageSize,
    });
  }

  /**
   * Factory method to easily create a paginated response DTO from raw data.
   *
   * @param data - Items for the current page.
   * @param totalItems - Total number of items across all pages.
   * @param page - Current page number (1-based).
   * @param pageSize - Number of items per page.
   */
  static from<T>(data: T[], totalItems: number, page: number, pageSize: number) {
    return new PaginationResponseDto<T>({
      data,
      totalItems,
      totalPages: Math.ceil(totalItems / pageSize),
      currentPage: page,
      pageSize,
    });
  }
}
