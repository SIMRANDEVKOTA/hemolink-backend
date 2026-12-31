import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;
export const USER_ROLES = ['donor', 'recipient'] as const;

export type BloodGroup = (typeof BLOOD_GROUPS)[number];
export type UserRole = (typeof USER_ROLES)[number];
export type UserDocument = HydratedDocument<User>;

@Schema({
  timestamps: true,
  toJSON: {
    transform: (_doc, ret: Record<string, unknown>) => {
      delete ret.password;
      delete ret.__v;
      return ret;
    },
  },
})
export class User {
  @Prop({ required: true, trim: true })
  fullName: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, select: false })
  password: string;

  @Prop({ required: true })
  phone: string;

  @Prop({ required: true, type: String, enum: BLOOD_GROUPS })
  bloodGroup: BloodGroup;

  @Prop({ required: true, trim: true })
  city: string;

  @Prop({ type: String, enum: USER_ROLES, default: 'donor' })
  role: UserRole;

  @Prop({ default: true })
  isAvailable: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);