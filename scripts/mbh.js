const flowers = ['lily', 'Rose', 'jasepin','sunflower'];
function changeArr(arr) {
    arr[0] = 'lily';
}
changeArr(flowers);
console.log(flowers);

const removeElement =  newArr => {
      newArr.push('MariGold');
}
removeElement(flowers);
console.log(flowers);

const animals = ['rabbits', 'cats', 'lion', 'sheep', 'leopard', 'mammals'];

const secretMessage = animals.map(animals => {
    return animals[0];
});

console.log(secretMessage.join(''));
const bigNumbers = [100, 200, 300, 400, 500 ];

const smallNumbers = bigNumbers.map (num => num/100);
console.log(smallNumbers);

const flower = ['sunflower','Rose', 'jasmine'];

const message = flower.map(flower =>  {
    return flower[0];
});
//console.log(checkmessage.join(','))

const cards = ['spades', 'diamonds', 'hearts', 'Aces'];

const winningMatch = cards.findIndex( cards => {
    return cards === 'spades'; true ; false
})

const newNumbers = [ 1, 3, 5, 7];

const newSum = newNumbers.reduce((accumulator, currentValue)=> {
    console.log('The value of accumulator: ', accumulator);
    console.log('The value of currentValue: ', currentValue);
    return accumulator + currentValue
}, 10);
console.log(newSum);

// reduce property.
// const AddingOfnum = [1, 3, 8, 9 ];
//const adding = Add.filter(add => {
   // console.log('Adding the numbers:' , accumulator);
    //console.log('subtracting the numbers:', currentValue);
// }, 120)
//console.log(AddingOfnum);

//const subtracting = [2, 5, 7, 9];
//const subtractofnum = subtract.map(sub =>{
   // console.log('Subtracting the number', accumulators);
   // console.log('Multiplying the numbers' , currentValues);
// })

// privacy property and this keyword.
const robot = {
    _energyLevel: 120,
    recharge() {
        this._energyLevel += 30%
        console.log(`Recharged your robot is currently at ${this._energyLevel}%`);
    }
};
robot.energyLevel = 'high';
robot.recharge()

const robot = {
    _model: model,
    _mobile: mobile,
    get roboting() {
        if(this._mobile === 'model') {
            return 'My robot is running now!'
        } else {
            console.log('Robot is running out.')
        }
    }
};
const newRobot = roboting.model;
roboting.mobile;