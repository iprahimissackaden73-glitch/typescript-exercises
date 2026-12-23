// 1. UserRole Enum

enum UserRole {
  SuperAdmin = "superadmin",
  Moderator = "moderator",
  Viewer = "viewer"
}

// 2. canEdit Function

function canEdit(role: UserRole): boolean {
  return role !== UserRole.Viewer;
}

// 3. Call the function

console.log(canEdit(UserRole.SuperAdmin)); // true
console.log(canEdit(UserRole.Moderator));  // true
console.log(canEdit(UserRole.Viewer));     // false


// 4. Type Assertion with as

const button = document.querySelector("button") as HTMLButtonElement | null;

if (button) {
  button.disabled = true;
}