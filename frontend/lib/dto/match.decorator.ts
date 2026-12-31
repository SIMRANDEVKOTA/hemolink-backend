import { ValidateBy, type ValidationOptions } from "class-validator";

// Custom rule: this field must be the same as another field
export function SameAs(otherField: string, options?: ValidationOptions) {
  return ValidateBy(
    {
      name: "sameAs",
      validator: {
        validate: (value, args) =>
          value === (args?.object as Record<string, unknown>)[otherField],
      },
    },
    options,
  );
}