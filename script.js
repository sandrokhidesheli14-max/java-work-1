let firstName = "სანდრო";         
let lastName = "ხიდეშელი";      
let age = 23;                     
let email = "sandro@gmail.com"; 
let phone = "+599 12 34 56";      
let isAdult = age >= 23;          


console.log("სახელი:", firstName);
console.log("გვარი:", lastName);
console.log("ასაკი:", age);
console.log("იმეილი:", email);


console.log("%cტელეფონი: " + phone, "color: red;");

// boolean ყვითელი
console.log("%cსრულწლოვანი: " + isAdult, "color: yellow;");

// ასაკის შეცვლა შეიძლება
age = 24;
isAdult = age >= 18; // განახლება ასაკის მიხედვით

console.log("განახლებული ასაკი:", age);
console.log("%cგანახლებული სრულწლოვანება: " + isAdult, "color: yellow;");
