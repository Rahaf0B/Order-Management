import { IsOptional, IsString, IsArray } from 'class-validator';
import { Transform } from 'class-transformer';
import { PaginationDto } from '../pagination/pagination.dto';

export class SearchFilterDto extends PaginationDto {
  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.trim())
  search?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  sortBy?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  order?: ('ASC' | 'DESC')[];

  @IsOptional()
  @Transform(({ value }) => {
    if (Array.isArray(value)) return value;
    if (typeof value === 'string') return [value];
    return value;
  })
  @IsArray()
  @IsString({ each: true })
  filters?: string[];
}
