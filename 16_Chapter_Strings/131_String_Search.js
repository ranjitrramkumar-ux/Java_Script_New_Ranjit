// Searching & Checking

let url = "https://staging.vwo.com/api/login?retry=true";
// includes()
url.includes("staging"); // true
console.log(url.includes("staging")); // true
url.includes("production"); // false
console.log(url.includes("production")); // false

// startsWith / endsWith
let url = "https://staging.vwo.com/api/login?retry=true";
url.startsWith("https"); // true
console.log(url.startsWith("https")); // true
url.startsWith("http://"); // false
console.log(url.startsWith("http://")); // false
url.endsWith("true"); // true
console.log(url.endsWith("true")); // true

// indexOf / lastIndexOf
let url = "https://staging.vwo.com/api/login?retry=true";
console.log(url.indexOf("a")); // 8
console.log(url.lastIndexOf("a")); // 8
console.log(url.indexOf("nothere")); // -1

// ASCII -> A -> 65
