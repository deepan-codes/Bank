// displaySummary(movement1);
// const doller = movement1.map(mov => mov * 1.1);
//console.log(doller);
// const createUserName = function (ac) {
//   ac.forEach(function (acc) {
//     acc.userName = acc.owner
//       .split(' ')
//       .map(mov => mov[0])
//       .join('')
//       .toLowerCase();
//   });

/*
const n = us.split(' ');
const Newus = n.map(function (mov) {
  return mov[0];
});
const update = Newus.join('').toLowerCase();
console.log(update);
console.log(account1.userName);
*/
// const withdraw = movement1.filter(function (mov) {
//   return mov < 0;
// });
// console.log(withdraw);
/*Let's go back to Julia and Kate's study about dogs. This time, they want to convert
dog ages to human ages and calculate the average age of the dogs in their study.
Your tasks:
Create a function 'calcAverageHumanAge', which accepts an arrays of dog's
ages ('ages'), and does the following things in order:
1. Calculate the dog age in human years using the following formula: if the dog is<= 2 years old, humanAge = 2 * dogAge. If the dog is > 2 yearsold,
humanAge = 16 + dogAge * 4
2. Exclude all dogs that are less than 18 human years old (which is the same as
keeping dogs that are at least 18 years old)
3. Calculate the average human age of all adult dogs (you should already know
from other challenges how we calculate averages 😉)
4. Run the function for both test datasets
Test data:
§ Data 1: [5, 2, 4, 1, 15, 8, 3]
§ Data 2: [16, 6, 10, 5, 6, 1, 4]
GOOD LUCK 😀
*/
//   const calcAverageHumanAge = function (ages) {
//     const humanAge = ages
//       .map(age => {
//         if (age <= 2) {
//           return 2 * age;
//         } else if (age > 2) {
//           return 16 + age * 4;
//         }
//       })
//       .filter(age => age >= 18);

//     const AverageHumanAge =
//       humanAge.reduce((acc, mov) => acc + mov, 0) / humanAge.length;
//     console.log(AverageHumanAge);
//   };
//   calcAverageHumanAge([5, 2, 4, 1, 15, 8, 3]);
//   calcAverageHumanAge([16, 6, 10, 5, 6, 1, 4]);
// }

////                   DATA SECTION                         ///////
