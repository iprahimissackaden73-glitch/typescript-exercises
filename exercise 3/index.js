"use strict";
function fullName(firstName, lastName) {
    return `${firstName} ${lastName}`;
}
console.log(fullName("iprahim", "issack"));
function registerUser(username, password, language) {
    if (username.length >= 5 && password.length >= 8 && language.length > 0) {
        return true;
    }
    else {
        return false;
    }
}
console.log(registerUser("iprahim", "password123", "English"));
function register(username, language, isAdmin) {
    if (username.length >= 5 && language.length > 0) {
        return true;
    }
    else {
        return false;
    }
}
console.log(register("Ibrahim", "English"));
function average(...scores) {
    return scores.reduce((acc, score) => acc + score, 0) / scores.length;
}
console.log(average(85, 90, 78, 92, 88));
