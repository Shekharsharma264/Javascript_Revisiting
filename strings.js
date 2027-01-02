name = "Chandrashekhar Sharma";
id = 23;

console.log(`hello ${name}. your id is ${id}.`);

name1 = name.slice(7); //slicing by only indexStart
console.log(name1);
name2 = name.slice(7, 14); //slicing by only indexStart & indexEnd
console.log(name2);

name3 = name.replace("Sharma", "Shekhawat");
console.log(name3);

console.log();

paragraph = "This dog's name is just Dog! Yes, that is the name.";

console.log(paragraph.replace("just", "sexy"));
console.log(paragraph.replace("is", "was")); //wrong
console.log(paragraph.replace(/\bis\b/, "was")); //for first matched word.(take seperate word.)
console.log(paragraph.replace(/\bis\b/g, "was")); //for all matched word.(that g means global.)

console.log();

const str = "Saturday night plans";

console.log(str.startsWith("Sat"));
console.log(str.startsWith("Sat", 5)); //with position.(it will find that "sat" is on 3rd index or not.)

console.log();

const word = "Mozilla";
console.log(word.substring(1, 3));
console.log(word.substring(3, 5));
console.log(word.substring(2));

console.log();

const greeting = "   Hello world!   ";
console.log(greeting.trim()); //remove unwanted spaces.
console.log(greeting.trimStart()); //remove unwanted spaces at starting.
console.log(greeting.trimEnd()); //remove unwanted spaces at ending.

console.log();
