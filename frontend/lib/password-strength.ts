// The checklist shown while the user types a password
const rules = [
  { label: "8 or more characters", test: (value: string) => value.length >= 8 },
  { label: "A letter", test: (value: string) => /[A-Za-z]/.test(value) },
  { label: "A number", test: (value: string) => /\d/.test(value) },
];

export function checkPassword(password: string) {
  return rules.map((rule) => ({ label: rule.label, passed: rule.test(password) }));
}