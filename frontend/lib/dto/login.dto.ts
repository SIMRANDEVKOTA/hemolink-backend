import { IsBoolean, IsNotEmpty, Matches } from "class-validator";

// Either an email address or a 10 digit Nepali mobile number
const EMAIL_OR_PHONE = /^([^\s@]+@[^\s@]+\.[^\s@]+|9[678]\d{8})$/;

export class LoginDto {
  @Matches(EMAIL_OR_PHONE, { message: "Enter a valid email or phone number" })
  identifier = "";

  @IsNotEmpty({ message: "Enter your password" })
  password = "";

  @IsBoolean()
  remember = false;
}