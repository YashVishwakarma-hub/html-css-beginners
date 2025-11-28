let spaceship = {
  passengers : [{name : 'Space dog'}],
  telescope: {
    yearsbuilt : 1903,
    modelnumber: " 5690-XLT",
    focusLength : 2032
  },
  crew: {
    captain: {
      name : 'Vikram batara',
      degree: 'Aeronotical engineering ',
      encourageteam() { console.log('We have to fly within few minutes later...')},
      'favorite foods': ['candy', 'cheese', 'spanich'],
    }
  },
  Engines : {
    model : "nimbus2000",
  },
  nanoelectronics : {
    computer: {
      terabyte : "100",
      monitor : 'HD',
    },
    'back-up': {
      battery : 'lithium',
      terabyte: '50',
    }
  }
}

let capFave = spaceship.crew.captain['favorite foods'][0];
let firstpassengers = spaceship.passengers[0];

let spaceShip = {
  hometown : 'New York',
  'Fuel Type' : 'glorious gold',
}
let greenEnergy = obj => {
  obj['Fuel Type'] = 'Expensive jewelery'
}

let remoteMachine = obj => {
  obj.Machine = true
};

greenEnergy(spaceShip);
remoteMachine(spaceShip);
console.log(spaceShip);

let person = {name : 'John', age : 30};
for (let prop of Object.keys(person)) {
  console.log(prop + "," + person[prop]);
};

for (let crewMember in spaceship.crew) {
  console.log(`${crewMember}: ${spaceship.crew[crewMember].name}`)
};

for (let crewMember in spaceship.crew) {
  console.log(`${spaceship.crew[crewMember].name}: ${spaceship.crew[crewMember]}.degrees`)
};