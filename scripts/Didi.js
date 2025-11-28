let company = ['Boat', 'apple', 'facebook', 'google'];
let brands = ['Boat', 'apple', 'Netflix'];
let comparing = [];
for (let i = 0; i < company.length; i++ ) {
    for( let j = 0; j < brands.length; j++) {
        if (company[i] === brands[j]) {
            comparing.push(company[i]);
        }
    }
};

const cards = ['spade', 'diamonds', 'clubs','gold'];

let currentcards;
while (currentcards != 'spade') {
    currentcards = cards[Math.floor(Math.random(0) * 4)];
    console.log(currentcards);
}

let cupsOfSugarNeeded = 3;
let cupsAdded = 0;

do {
    cupsAdded++;
    console.log(cupsAdded + 'cups was added')

} while ( cupsAdded < cupsOfSugarNeeded);

higherOrderfunctions (anotherfunctions);

const addTwo = num => {
    return num + 2;
}

const checkConsistent = (func, val) => {
    let checkA = val + 2;
    let checkB = func(val);
    return checkA === checkB ? checkConsistent : 'inconsistent string';
} 

console.log(checkConsistent(addTwo, 12))

const subThree = minus => {
    return minus - 3;
}

const checkingContinously = (func, val) => {
    let selfbooks = val + 2;
    let nonfiction = func(val);
    return selfbooks > nonfiction ? checkingContinously : 'inchecking array already checked';
}
console.log(checkingContinously(addTwo, 13));

const numbers = {
    'General number': 'serial number', 
    color: 'black'
}
console.log(numbers);
numbers.color;
const RealNumbers = numbes['General numbers'];

let perons = {
    name: 'shanti devi',
    age : 'Twenty - one ',
    nationality: 'Indian',
}
console.log(person['Ayush vishwakarma']);
console.log(person.name);

let retreatMessage = 'Hello , and welcome to the portal message.com, Our company wil provide excellent services to the customer by trusted company like google, facebook, and netfliex';

let alienShip = {
    invade() {
        console.log(retreateMessage);
    },
    takeOff() {
        console.log('Take this challenge!')
    }
};
alienShip.invade();
alienShip.takeOff();