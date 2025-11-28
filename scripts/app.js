const starsBlinking = "Gobally starred stars";
const getSkeylist = () => {
  let stars = "Expanding the whole  world";
  return (
    "The stars in the sky arttacthed by the human heart" +
    starsBlinking +
    "stars"
  );
};
console.log(getSkeylist());

// `myName` is a string (not a function). Calling `myName()` causes a TypeError.
// Keep `myName` as a string and call the function that returns a full description instead.
const myName = "Hello world";
const myDescription = "hello dosto";

const myStranger = () => {
  return (
    "my name is " +
    myName +
    "and description is" +
    myDescription +
    "my name is  yash Vishwakarma"
  );
};
// Don't call `myName()` — it's not a function. Use the variable directly or call `myStranger()`
// to get the full descriptive string.
console.log(myName); // prints the name string
console.log(myStranger()); // prints the combined description string
