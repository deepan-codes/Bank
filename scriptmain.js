'use strict';
const account1 = {
  owner: 'Deepan Raj',
  movements: [200, 450, -120, 3000, -900, 199, 300, 55, 45, -1000, 2000],
  interestRate: 1.2, //%
  pin: 1111,
  type: 'premium',
  movementsDate: [
    '2025-10-02T05:48:09.120Z',
    '2023-07-14T22:03:45.512Z',
    '2025-10-02T09:15:30.123Z',
    '2026-03-19T13:57:21.999Z',
    '2022-11-27T00:30:05.045Z',
    '2025-10-01T00:30:05.045Z',
    '2024-04-08T11:25:33.678Z',
    '2025-09-29T19:40:12.305Z',
    '2027-09-22T19:40:12.305Z',
    '2027-09-22T19:40:12.305Z',
    '2029-02-16T06:59:55.890Z',
  ],
};
const account2 = {
  owner: 'Jhon Smith',
  movements: [6700, 340, -1200, 350, -90, 400, 700, -2500],
  interestRate: 1.5, //%
  pin: 2222,
  type: 'standard',

  movementsDate: [
    '2024-02-10T12:20:45.432Z',
    '2027-06-03T03:45:22.876Z',
    '2021-09-18T09:13:11.901Z',
    '2025-05-29T18:33:07.654Z',
    '2028-08-15T07:59:40.210Z',
    '2026-11-22T14:49:53.512Z',
    '2022-03-05T21:27:39.777Z',
    '2029-12-01T05:14:28.325Z',
  ],
};
const account3 = {
  owner: 'Forrest Gump',
  movements: [200, -600, 2200, -300, -90, 400, 500, -900],
  interestRate: 0.7, //%
  pin: 3333,
  type: 'premium',

  movementsDate: [
    '2025-01-25T06:18:22.145Z',
    '2023-03-30T23:41:57.876Z',
    '2027-08-19T14:22:35.990Z',
    '2029-04-07T02:59:44.211Z',
    '2022-12-12T16:37:29.765Z',
    '2026-07-05T08:55:48.432Z',
    '2028-09-17T12:12:54.678Z',
    '2024-10-11T20:44:36.509Z',
  ],
};
const account4 = {
  owner: 'Sara Smith',
  movements: [-700, -600, 9200, -400, -90, 40, 50, -800],
  interestRate: 1, //%
  pin: 4444,
  type: 'basic',
  movementsDate: [
    '2021-11-08T10:23:12.450Z',
    '2025-07-14T19:38:59.874Z',
    '2023-05-02T01:42:27.911Z',
    '2029-06-21T15:17:44.623Z',
    '2022-08-27T04:56:33.708Z',
    '2024-09-09T22:30:15.365Z',
    '2025-10-01T11:45:21.189Z',
    '2025-10-02T07:09:55.276Z',
  ],
};
const accounts = [account1, account2, account3, account4];
accounts.forEach(function (acc) {
  acc.userName = acc.owner
    .split(' ')
    .map(mov => mov[0])
    .join('')
    .toLowerCase();
});
// createUserName(accounts);
///                             select element        ////////
const movementsContainer = document.querySelector('.movement');
const summaryIn = document.querySelector('.in');
const summaryOut = document.querySelector('.out');
const summaryInterest = document.querySelector('.interest');
const Welcome = document.querySelector('.welcome');
const transName = document.querySelector('.input-transn');
const transAmount = document.querySelector('.input-transp');
const transbutt = document.querySelector('.transction-butt-1');
const userNameIn = document.querySelector('.login__input--user');
const userPassIn = document.querySelector('.login__input--pin');
const error = document.querySelector('.error');
const form = document.querySelector('.login');
const containerApp = document.querySelector('.app');
const closeAccount = document.querySelector('.close-Butt');
const closeName = document.querySelector('.close-name');
const closePass = document.querySelector('.close-pass');
const reqAmount = document.querySelector('.req-amount');
const reqButton = document.querySelector('.request-butt-1');
const sortbtn = document.querySelector('.sort');
const currentDate = document.querySelector('.date-m');
const logOutTime = document.querySelector('.logout-time');
/////////////////////////         fuction    //////////////////////////////////////////////
// const now = new Date();
// const date = String(now.getDate()).padStart(2, 0);
// const month = String(now.getMonth() + 1).padStart(2, 0);
// const year = String(now.getFullYear());
// const hour = String(now.getHours()).padStart(2, 0);
// const min = String(now.getMinutes()).padStart(2, 0);
const now = new Date();
const option = {
  month: 'short',
  day: 'numeric',
  date: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
};
let time, timeT;
const timeOut = function () {
  time = 120;
  timeT = setInterval(() => {
    const min = String(Math.trunc(time / 60)).padStart(2, 0);
    const sec = String(time % 60).padStart(2, 0);
    logOutTime.textContent = `${min}:${sec}`;
    if (time == 0) {
      clearInterval(timeT);
      containerApp.style.opacity = 0;
      Welcome.textContent = 'Log in to get started';
    }
    time--;
  }, 1000);
};

const lan = navigator.language;
currentDate.textContent = new Intl.DateTimeFormat(lan, option).format(now);
const displayDate = function (date) {
  const calcDate = function (data1, data2) {
    console.log(Math.round(Math.abs(data2 - data1) / (1000 * 60 * 60 * 24)));
    return Math.round(Math.abs(data2 - data1) / (1000 * 60 * 60 * 24));
  };
  const calcDateTrans = calcDate(new Date(), date);
  if (calcDateTrans === 0) return 'TODAY';
  if (calcDateTrans === 1) return 'YESTERDAY';
  if (calcDateTrans <= 7) return `${calcDateTrans}Days ago`;
  const dat = String(date.getDate()).padStart(2, 0);
  const mont = String(date.getMonth() + 1).padStart(2, 0);
  const yea = String(date.getFullYear());
  return `${dat}/${mont}/${yea}`;
};

const displayBalance = function (accu) {
  accu.balance = accu.movements.reduce(function (acc, mov) {
    return acc + mov;
  }, 0);
  const topBalance = (document.querySelector('.top-balance').textContent =
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(accu.balance));
};
//displayBalance(movement1);
const displaySummary = function (ac) {
  const summaryInValue = ac.movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov);
  summaryIn.textContent = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(summaryInValue);
  const summaryOutValue = ac.movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov);
  summaryOut.textContent = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(Math.abs(summaryOutValue));
  const summaryInterestValue = ac.movements
    .filter(mov => mov > 0)
    .map(mov => (mov * ac.interestRate) / 100)
    .filter(mov => mov >= 1)
    .reduce((acc, mov) => acc + mov, 0);

  summaryInterest.textContent = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(summaryInterestValue);
};
const display = function (acc, sort = false) {
  movementsContainer.innerHTML = '';
  const mov = sort
    ? acc.movements.slice().sort((a, b) => a - b)
    : acc.movements;
  mov.forEach(function (movement, i) {
    const currDate = new Date(acc.movementsDate[i]);

    const dateTrans = displayDate(currDate);
    const type = movement > 0 ? 'depoist' : 'withdraw';
    const html = `<div class="movement-row">
      <div class="movement-type movement-type-${type}">${i + 1}${type}</div>
      <div class="date">${dateTrans}</div>
      <div class="amount">${new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
      }).format(Math.abs(movement))}</div>
      </div>`;
    movementsContainer.insertAdjacentHTML('afterbegin', html);
  });
};
let sorte = false;
sortbtn.addEventListener('click', function (e) {
  e.preventDefault();
  display(account, !sorte);
  sorte = !sorte;
});
let account;
form.addEventListener('submit', function (e) {
  e.preventDefault();
  console.log('login');
  const currentName = userNameIn.value.toLowerCase();
  const currentPass = Number(userPassIn.value);
  const userN = accounts.find(arr => arr.userName === currentName);

  if (userN && currentPass === Number(userN.pin)) {
    containerApp.style.opacity = 1;

    // Clear input fields
    account = accounts.find(arr => arr.userName === currentName);

    Welcome.textContent = `Welcome,${account.owner.split(' ')[0]}`;

    userNameIn.value = userPassIn.value = '';
    userPassIn.blur();
    if (time) clearInterval(timeT);
    timeOut();
    displayBalance(account);
    display(account);
    displaySummary(account);
  } else {
    error.textContent = 'WRONG Invalid User or Password';
  }
});
reqButton.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Math.floor(Number(reqAmount.value));
  // console.log(amount);
  // console.log(amount > 0 && account.movements.some(arr => arr > amount * 0.1));
  if (amount > 0 && account.movements.some(arr => arr > amount * 0.1)) {
    account.movements.push(amount);
    account.movementsDate.push(new Date().toISOString());
    reqAmount.value = '';
    if (time) clearInterval(timeT);
    timeOut();
    setTimeout(function () {
      displayBalance(account);
      display(account);
      displaySummary(account);
    }, 2000);
  }
});
closeAccount.addEventListener('click', function (e) {
  e.preventDefault();
  // console.log(closeName.value === account.userName);
  // console.log(Number(closePass.value) === Number(account.pin));
  if (
    closeName.value === account.userName &&
    Number(closePass.value) === Number(account.pin)
  ) {
    const findIndex = accounts.findIndex(
      arr => arr.userName === closeName.value
    );
    accounts.splice(findIndex, 1);
  }
        Welcome.textContent = 'Log in to get started';

  closeName.value = closePass.value = '';
  containerApp.style.opacity = 0;
});
///                        code                             ////////
// const movement1 = account1.movements;
// display(movement1);

transbutt.addEventListener('click', function (e) {
  e.preventDefault();

  const userTrans = transName.value;
  const useramount = Number(transAmount.value);
  const transAccount = accounts.find(arr => arr.userName === userTrans);
  if (transAccount) {
    if (
      account.balance >= useramount &&
      useramount > 0 &&
      userTrans !== account.userName
    ) {
      transAccount.movements.push(useramount);
      transAccount.movementsDate.push(new Date().toISOString());

      account.movements.push(-useramount);
      account.movementsDate.push(new Date().toISOString());
      transName.value = transAmount.value = '';
      if (time) clearInterval(timeT);
      timeOut();

      displayBalance(account);
      display(account);
      displaySummary(account);
    }
  }
});
// setInterval(function () {
//   const clock = new Date();
//   const hourC = clock.getHours();
//   const minC = clock.getMinutes();
//   const secC = clock.getSeconds();
//   const milliC = clock.getMilliseconds();
//   console.log(`${hourC}:${minC}:${secC}:${milliC}`);
// }, 1000);

