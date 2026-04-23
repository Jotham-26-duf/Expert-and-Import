 

 /*
 
charAt() method and bracket notation to access characters in a string

 let index = "Jotham";
 console.log(index.charAt(0));  // charAt() method
 console.log(index.charAt(1));  // charAt() method
 console.log(index.charAt(6));  // charAt() method can return empty string if index in out of range
 console.log(index[0]); // Bracket notation can be used to access characters in a string
 console.log(index[1]); // Bracket notation can return undefined if index is out of range
 console.log(index[9]); // Bracket notation
 
 //at method to access characters in a string with negative index

const name = "Jotham";
console.log(name.at(0)); // at() method
console.log(name.at(-1)); // at() method with negative index
console.log(name.at(6)); // at() method can return undefined if index is out of range

 // slice() method and substring() method to extract parts of a string

let name =  'ALEXIS';
console.log(name.slice(0,1))
console.log(name.substring(1, 6))
console.log(name.slice(-6,-1)) // slice() method can accept negative index
console.log(name.substring(-2, 4)) // substring() method treats negative index as 0
console.log(name.slice(2)) // slice() method can extract from a given index to the end of the string
console.log(name.substring(2)) // substring() method can extract from a given index to the end of the string

// split() method to split a string into an array of substrings separated  

 let mystring = 'Dufitumurengezi,Jotham,Alexis,Jean';

 console.log(mystring.split(" ")); // split() method with space as separator
 let names = mystring.split(","); // split() method with comma as separator
 console.log(names); // Output: ["Dufitumurengezi", "Jotham", "Alexis", "Jean"] 
  let name1 = mystring.split("") // split() method with each character as a separator
  console.log(name1); // Output: ["D", "u", "f", "i", "t", "u", "m", "u", "r", "e", "n", "g", "e", "z", "i", ",", "J", "o", "t", "h", "a", "m", ",", "A", "l", "e", "x", "i", "s", ",", "J", "e", "a", "n"]
  console.log(mystring.split("-")); // split() method with each character as a separator
  let name2 = mystring.split(",", [1])  // split() method with comma as separator and limit of 1
  console.log(name2); // Output: ["Dufitumurengezi"] because the limit is 1
  let name3 = mystring.split(",", [2]) // split() method with comma as separator and limit of 2
   let name = "dufitumurengezi";
  console.log(name.indexOf("t")); // indexOf() method to find the index of the first occurrence of a character
  console.log(name.lastIndexOf("u", 3)); // lastIndexOf() method to find the index of the last occurrence of a character
  console.log(name.lastIndexOf("r")); // lastIndexOf() method to find the index of the last occurrence of a character
  console.log(name.startsWith("d")); // startsWith() method to check if a string starts with a specific character
  console.log(name.endsWith("f")); // endsWith() method to check if a string ends with a specific character
  console.log(name3); // Output: ["Dufitumurengezi", "Jotham"] because the limit is 2

   // includes() method to check if a string contains a specific character or substring

  const myname = "jotham alexis dufitumurengezi";
  let name = myname.includes("alexis"); // includes() method to check if a string contains a specific character or substring
  let name1 = myname.includes("alexis", 10); // includes() method with position parameter
  console.log(name); // Output: true because "alexis" is in the string
  console.log(name1); // Output: false because "alexis" is not in the string after index 10 
  // toupperCase() method and toLowerCase() method to convert a string to uppercase or lowercase
   
  let name = "jotham alexis";
  let name1  = name.toUpperCase(); // toUpperCase() method to convert a string to uppercase
  let name2 = name.toLowerCase(); // toLowerCase() method to convert a string to lowercase
    console.log(name1); // Output: "JOTHAM ALEXIS"    
    console.log(name2); // Output: "jotham alexis" because the string is already in lowercase

 // toLocaleUpperCase() method to convert a string to uppercase based on the locale
 // In Turkish, the uppercase version of "i" is "İ" (with a dot), and the lowercase version of "I" is "ı" (without a dot).
 // toLocaleLowerCase() method to convert a string to lowercase based on the locale

    const city = "  istanbul   ";
console.log(city.toUpperCase()); // "ISTANBUL" (Standard)
console.log(city.toLocaleUpperCase('tr-TR')); // "İSTANBUL" (Correct Turkish)

 // trim() method to remove whitespace from both ends of a string (trimStart() and trimEnd() methods to remove whitespace from the start or end of a string)

let city1 = city.trim(); // trim() method to remove whitespace from both ends of a string
console.log(city1); // Output: "istan bul" because the trim() method removes the whitespace from both ends of the string
 // replace() and replaceAll() methods to replace occurrences of a substring with another substring

let mystring = "I love JavaScript. JavaScript is my favorite programming language.";
let newString = mystring.replace("JavaScript", "Python"); // replace() method to replace the first occurrence of a substring with another substring
console.log(newString); // Output: "I love Python. JavaScript is my favorite programming language." because the replace() method
//   only replaces the first occurrence of "JavaScript"
let newstring1 = mystring.replaceAll("JavaScript", "Python"); // replaceAll() method to replace all occurrences of a substring with another substring
console.log(newstring1); // Output:"I love Python. Python is my favorite programming language." because the replaceAll() method replaces all occurrences of "JavaScript" with "Python
// repeat() method to repeat a string a sppecified number of times 
let n = mystring.repeat(2); // repeat() method to repeat a string a specified number of times
console.log(n); // Output: "I love JavaScript. JavaScript is my favorite programming language." repeated 2 times
 let padStart = mystring.padStart(100, "*"); // padStart() method to pad the start of a string with a specified character until it reaches a specified length
 console.log(padStart); // Output: "****I love JavaScript. JavaScript is my favorite programming language." because the padStart() method pads the start of the string with "*" until it reaches a length of 100
 let padEnd = mystring.padEnd(100, "*"); // padEnd() method to pad the end of a string with a specified character until it reaches a specified length
 console.log(padEnd); // Output: "I love JavaScript. JavaScript is my favorite programming language.****" because the padEnd() method pads the end of the string with "*" until it reaches a length of 100
 


const username = "JERIME";
const welcame = document.getElementById("i");
welcame.textContent += username === "" ? `Guest` : username;

*/



// IMPORT multiple functions from one file
import {
greeting,
  calculateEnergy,
  batteryCapacity,
  numberOfPanels,
  myname,
} from './pv.js';


const load = 500;        // W
const hours = 5;         // hours/day
const voltage = 12;      // V
const dod = 0.8;         // battery depth of discharge
const panelPower = 250;  // W per panel
const sunHours = 5;      // peak sun hours

const b = greeting("Jotham", "Monday");
const energy = calculateEnergy(load, hours);
const battery = batteryCapacity(energy, voltage, dod);
const panels = numberOfPanels(energy, panelPower, sunHours);
const m = myname("Jotham", "Dufitumurengezi");

console.log("----- SOLAR SYSTEM DESIGN -----");
console.log("Energy (Wh):", energy);
console.log("Battery Capacity (Ah):", battery.toFixed(2));
console.log("Number of Panels:", Math.ceil(panels));
console.log(b);




































