import { IsEmail, IsIn, IsNotEmpty, Matches, MaxLength, MinLength } from "class-validator";
import { SameAs } from "./match.decorator";

export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export class RegisterDto {
  @IsIn(["donor", "recipient"])
  role = "donor";

  @IsNotEmpty({ message: "Enter your full name" })
  fullName = "";

  @IsEmail({}, { message: "Enter a valid email address" })
  email = "";

  @Matches(/^9[678]\d{8}$/, { message: "Enter a 10 digit Nepali mobile number" })
  phone = "";

  @IsNotEmpty({ message: "Enter your city" })
  city = "";

  // Same password rules as the backend
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)/, { message: "Add at least one letter and one number" })
  @MaxLength(64, { message: "Use at most 64 characters" })
  @MinLength(8, { message: "Use at least 8 characters" })
  password = "";

  @SameAs("password", { message: "Passwords do not match" })
  @IsNotEmpty({ message: "Type your password again" })
  confirmPassword = "";

  @IsIn(BLOOD_GROUPS, { message: "Choose your blood type" })
  bloodGroup = "";
}