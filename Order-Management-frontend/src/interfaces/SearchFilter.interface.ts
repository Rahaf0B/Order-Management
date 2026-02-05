import type { Pagination } from "./pagination.interface";

export interface SearchFilter {
    search?: string;                 
    filters?: string[];              
    sortBy?: string[];                
    order?: ('ASC' | 'DESC')[];                         
  }
  
  export interface FilteredPagination<T> {
    filters: SearchFilter;           
    pagination: Pagination<T>; 
  }
  