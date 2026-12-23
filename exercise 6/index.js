"use strict";
// 1. UserRole Enum
var UserRole;
(function (UserRole) {
    UserRole["SuperAdmin"] = "superadmin";
    UserRole["Moderator"] = "moderator";
    UserRole["Viewer"] = "viewer";
})(UserRole || (UserRole = {}));
// 2. canEdit Function
function canEdit(role) {
    return role !== UserRole.Viewer;
}
// 3. Call the function
console.log(canEdit(UserRole.SuperAdmin)); // true
console.log(canEdit(UserRole.Moderator)); // true
console.log(canEdit(UserRole.Viewer)); // false
// 4. Type Assertion with as
const button = document.querySelector("button");
if (button) {
    button.disabled = true;
}
