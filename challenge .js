/*Julia and Kate are still studying dogs, and this time they are studying if dogs are
eating too much or too little.
Eating too much means the dog's current food portion is larger than the
recommended portion, and eating too little is the opposite.
Eating an okay amount means the dog's current food portion is within a range 10%
above and 10% below the recommended portion (see hint).
Your tasks:

1. Loop over the 'dogs' array containing dog objects, and for each dog, calculate
the recommended food portion and add it to the object as a new property. Do
not create a new array, simply loop over the array. Forumla:
recommendedFood = weight ** 0.75 * 28. (The result is in grams of
food, and the weight needs to be in kg)


2. Find Sarah's dog and log to the console whether it's eating too much or too
little. Hint: Some dogs have multiple owners, so you first need to find Sarah in
the owners array, and so this one is a bit tricky (on purpose) 🤓


3. Create an array containing all owners of dogs who eat too much
('ownersEatTooMuch') and an array with all owners of dogs who eat too little
('ownersEatTooLittle').


4. Log a string to the console for each array created in 3., like this: "Matilda and
Alice and Bob's dogs eat too much!" and "Sarah and John and Michael's dogs eat
too little!"


5. Log to the console whether there is any dog eating exactly the amount of food
that is recommended (just true or false)


6. Log to the console whether there is any dog eating an okay amount of food
(just true or false)


7. Create an array containing the dogs that are eating an okay amount of food (try
to reuse the condition used in 6.)


8. Create a shallow copy of the 'dogs' array and sort it by recommended food
portion in an ascending order (keep in mind that the portions are inside the
array's objects 😉)

The Complete JavaScript Course 26
Hints:
§ Use many different tools to solve these challenges, you can use the summary
lecture to choose between them 😉
§ Being within a range 10% above and below the recommended portion means:
current > (recommended * 0.90) && current < (recommended *
1.10). Basically, the current portion should be between 90% and 110% of the
recommended portion.
Test data:
 const dogs = [
 { weight: 22, curFood: 250, owners: ['Alice', 'Bob'] },
 { weight: 8, curFood: 200, owners: ['Matilda'] },
 { weight: 13, curFood: 275, owners: ['Sarah', 'John'] },
 { weight: 32, curFood: 340, owners: ['Michael'] },
 ];
GOOD LUCK �
*/
////////////////////////                                        1 )                                      //////////////////////////////////////
/*
1. Loop over the 'dogs' array containing dog objects, and for each dog, calculate
the recommended food portion and add it to the object as a new property. Do
not create a new array, simply loop over the array. Forumla:
recommendedFood = weight ** 0.75 * 28. (The result is in grams of
food, and the weight needs to be in kg)

*/
/*
const dogs = [
  { weight: 22, curFood: 250, owners: ['Alice', 'Bob'] },
  { weight: 8, curFood: 200, owners: ['Matilda'] },
  { weight: 13, curFood: 275, owners: ['Sarah', 'John'] },
  { weight: 32, curFood: 340, owners: ['Michael'] },
];
dogs.forEach(dog => {
  dog.recommend = +(dog.weight ** 0.75 * 28).toFixed(2);
});
console.log(dogs);
///////////////////////////////////////////////       2)        ///////////////////////////////////////////////////////////////////////////////////
/* 2. Find Sarah's dog and log to the console whether it's eating too much or too
little. Hint: Some dogs have multiple owners, so you first need to find Sarah in
the owners array, and so this one is a bit tricky (on purpose) 🤓
*/
/*
const currentFood = dogs.find(dog => {
  return dog.owners.includes('Sarah');
});
console.log(currentFood);
if (currentFood.curFood > currentFood.recommend) {
  console.log("it's eating to much");
} else if (currentFood.curFood < currentFood.recommend) {
  console.log("it's eat too low");
} else if (
  currentFood.curFood > currentFood.recommend * 0.9 &&
  currentFood.curFood < currentFood.recommend * 1.1
) {
  console.log("it's eating okay");
}
const ownersEatTooMuch = [];
const ownersEatTooLow = [];
dogs.forEach(dog => {
  if (dog.curFood > dog.recommend) {
    ownersEatTooMuch.push(...dog.owners);
  } else if (dog.curFood < dog.recommend) {
    ownersEatTooLow.push(...dog.owners);
  }
});
console.log(ownersEatTooMuch);
console.log(ownersEatTooLow);
console.log(`${ownersEatTooMuch.join(' and ')} dogs eat too much`);
console.log(`${ownersEatTooMuch.join(' and ')} dogs eat too low`);
const res = dogs.some(dog => {
  return dog.curFood > dog.recommend * 0.9 && dog.curFood < dog.recommend * 1.1;
});
console.log(res);
const dogsascending=dogs.slice().sort((a, b) => a.recommend - b.recommend);
console.log(dogsascending);
*/
const now = new Date(8, 2007);
console.log(now);
