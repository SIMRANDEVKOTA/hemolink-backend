import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { BLOOD_GROUPS, USER_ROLES } from '../entities/user.entity.js';
import type { BloodGroup, UserRole } from '../entities/user.entity.js';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreateUserDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  @MaxLength(64)
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {
    message: 'password must contain at least one letter and one number',
  })
  password: string;

  @Matches(/^9[678]\d{8}$/, {
    message: 'phone must be a 10 digit Nepali mobile number',
  })
  phone: string;

  @IsIn(BLOOD_GROUPS)
  bloodGroup: BloodGroup;

  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  city: string;

  @IsOptional()
  @IsIn(USER_ROLES)
  role?: UserRole;
}