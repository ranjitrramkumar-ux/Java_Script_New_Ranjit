// String Properties & Basic Access

let a = "dasdadas\nadasd";
let a2 = 'dasdad "a"sdsa\ndasd';

{
    let str = "Hello, World!";
    console.log(str.length); // start 1
    console.log(str[0]); // index = 0
    console.log(str[7]); // index = 7
    console.log(str.at(-1)); // index = -1 (last character)
    console.log(str.at(-6)); // index = -6 (6th character from the end)
}

// charAt()
{
    let str = "Hello, World!";
    console.log(str.charAt(0));
    console.log(str.charCodeAt(0)); // 72 UTF-16 code unit for "H"
}
