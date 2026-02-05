import { SelectQueryBuilder, ObjectLiteral, Brackets } from "typeorm";
import { SearchFilterDto } from "../dtos/filters/search-filter.dto";

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  currentPage: number;
  limit: number;
  totalPages: number;
}

export interface SearchConfig {
  searchFields?: string[]; // fields to search in, e.g., ['name', 'email', 'description']
  filterableFields?: string[]; // fields allowed for filtering, e.g., ['status', 'priority', 'userId']
  entityAlias?: string; // custom entity alias (default: query builder alias)
}

/**
 * Generic pagination function with search, filters, and sorting for MySQL
 * @param queryBuilder - TypeORM SelectQueryBuilder
 * @param query - SearchFilterDto
 * @param config - Search and filter configuration
 */
export async function paginateWithSearch<T extends ObjectLiteral>(
  queryBuilder: SelectQueryBuilder<T>,
  query: SearchFilterDto,
  config: SearchConfig
): Promise<PaginatedResult<T>> {
  const { page = 1, limit = 10, search, filters, sortBy, order } = query;
  const entityAlias = config.entityAlias || queryBuilder.alias;

  // Apply search across specified fields
  if (search && config.searchFields && config.searchFields.length > 0) {
    queryBuilder.andWhere(
      new Brackets(qb => {
        config.searchFields!.forEach((field, index) => {
          const paramName = `search_${index}`;
          
          const fieldExpr = `${entityAlias}.${field}` ;
           
          
          if (index === 0) {
            qb.where(`${fieldExpr} LIKE :${paramName}`, {
              [paramName]: `%${search}%`
            });
          } else {
            qb.orWhere(`${fieldExpr} LIKE :${paramName}`, {
              [paramName]: `%${search}%`
            });
          }
        });
      })
    );
  }

  if (filters && filters.length > 0) {
    filters.forEach((f:string, index:number) => {

      const colonIndex = f.indexOf(':');
      if (colonIndex === -1) return;
      
      const key = f.substring(0, colonIndex);
      const value = f.substring(colonIndex + 1);
      
      if (key && value !== undefined && value !== '') {
        const paramName = `filter_${index}`;
        
        const sanitizedKey = key.replace(/[^a-zA-Z0-9_]/g, '');
        
        if (sanitizedKey) {
          queryBuilder.andWhere(`${entityAlias}.${sanitizedKey} = :${paramName}`, {
            [paramName]: value
          });
        }
      }
    });
  }
  
  // Apply sorting with whitelist protection
  if (sortBy && sortBy.length > 0) {
    const sortableFields = [...(config.searchFields || []), ...(config.filterableFields || [])];
    
    sortBy.forEach((field:string, index:number) => {
      const sanitizedField = field.trim();
      
      // Check if field is allowed for sorting
      if (sortableFields.includes(sanitizedField)) {
        const direction = order && order[index] ? order[index].toUpperCase() : "ASC";
        
        if (direction === "ASC" || direction === "DESC") {
          queryBuilder.addOrderBy(`${entityAlias}.${sanitizedField}`, direction);
        }
      }
    });
  }

  // Pagination with bounds checking
  const safePage = Math.max(1, page);
  const safeLimit = Math.min(Math.max(1, limit), 100);

  const [data, total] = await queryBuilder
    .skip((safePage - 1) * safeLimit)
    .take(safeLimit)
    .getManyAndCount();

  return {
    data,
    total,
    currentPage: safePage,
    limit: safeLimit,
    totalPages: Math.ceil(total / safeLimit),
  };
}