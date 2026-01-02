import { IsOptional, IsEnum, IsString, MinLength } from 'class-validator';
import { UserRole } from '../../../../generated/prisma/enums';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @MinLength(8)
  password?: string;

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}
