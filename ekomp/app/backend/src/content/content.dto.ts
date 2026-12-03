import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpsertContentDto {
  @IsString()
  @MaxLength(4000)
  tr!: string;

  @IsOptional()
  @IsString()
  @MaxLength(4000)
  en?: string | null;

  /** true: yayına almadan taslak olarak kaydeder. */
  @IsOptional()
  @IsBoolean()
  draft?: boolean;
}
