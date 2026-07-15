"use strict";

// Data
const account1 = {
  owner: "Ibrahim Yasser",
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  movementsDates: [
    "2019-11-18T21:31:17.178Z",
    "2019-12-23T07:42:02.383Z",
    "2020-01-28T09:15:04.904Z",
    "2020-04-01T10:17:24.185Z",
    "2020-05-08T14:11:59.604Z",
    "2020-07-26T17:01:17.194Z",
    "2020-07-28T13:03:12.929Z",
    "2023-09-14T10:51:36.790Z",
  ],
  currency: "USD",
  locale: "en-GB",
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: "Mohamed Omer",
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  movementsDates: [
    "2019-11-01T13:15:33.035Z",
    "2019-11-30T09:48:16.867Z",
    "2019-12-25T06:04:23.907Z",
    "2020-01-25T14:18:46.235Z",
    "2020-02-05T16:33:06.386Z",
    "2020-04-10T14:43:26.374Z",
    "2020-06-25T18:49:59.371Z",
    "2023-09-14T10:51:36.790Z",
  ],
  currency: "USD",
  locale: "en-US",
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: "Anas Khaled",
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  movementsDates: [
    "2016-11-14T13:15:33.035Z",
    "2017-07-30T09:48:16.867Z",
    "2018-11-02T06:04:23.907Z",
    "2019-04-19T14:18:46.235Z",
    "2020-10-23T16:33:06.386Z",
    "2021-01-09T14:43:26.374Z",
    "2022-02-15T18:49:59.371Z",
    "2023-09-14T10:51:36.790Z",
  ],
  currency: "CHF",
  locale: "fr-FR",
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: "Rawda Nasser",
  movements: [430, 1000, 700, 50, 90, -1250],
  movementsDates: [
    "2018-05-10T06:04:23.907Z",
    "2019-11-22T14:18:46.235Z",
    "2020-01-12T16:33:06.386Z",
    "2021-12-19T14:43:26.374Z",
    "2022-09-25T18:49:59.371Z",
    "2023-09-14T10:51:36.790Z",
  ],
  currency: "KRW",
  locale: "ko-KR",
  interestRate: 1,
  pin: 4444,
};

const account5 = {
  owner: "Nada Hossam",
  movements: [244, 2000, -700, 500, -900, 400, 3000, -1100],
  movementsDates: [
    "2019-06-12T13:15:33.035Z",
    "2020-11-30T09:48:16.867Z",
    "2021-12-05T06:04:23.907Z",
    "2022-01-25T14:18:46.235Z",
    "2022-04-17T16:33:06.386Z",
    "2022-10-10T14:43:26.374Z",
    "2023-08-25T18:49:59.371Z",
    "2023-09-14T10:51:36.790Z",
  ],
  currency: "EUR",
  locale: "pt-PT",
  interestRate: 1.7,
  pin: 5555,
};

const account6 = {
  owner: "Ziad Essam",
  movements: [300, -200, 700, -800, 900, 400, 3000, -1500],
  movementsDates: [
    "2021-07-05T13:15:33.035Z",
    "2021-09-02T09:48:16.867Z",
    "2021-10-13T06:04:23.907Z",
    "2022-03-25T14:18:46.235Z",
    "2022-12-05T16:33:06.386Z",
    "2023-04-10T14:43:26.374Z",
    "2023-06-25T18:49:59.371Z",
    "2023-09-14T10:51:36.790Z",
  ],
  currency: "EGP",
  locale: "ar-EG",
  interestRate: 0.9,
  pin: 6666,
};

// Accounts
const accounts = [account1, account2, account3, account4, account5, account6];

// Elements
const labelWelcome = document.querySelector(".welcome");
const labelDate = document.querySelector(".date");
const labelBalance = document.querySelector(".balance__value");
const labelSumIn = document.querySelector(".summary__value--in");
const labelSumOut = document.querySelector(".summary__value--out");
const labelSumInterest = document.querySelector(".summary__value--interest");
const labelTimer = document.querySelector(".timer");
const containerApp = document.querySelector(".app");
const containerMovements = document.querySelector(".movements");

const btnLogin = document.querySelector(".login__btn");
const btnTransfer = document.querySelector(".form__btn--transfer");
const btnLoan = document.querySelector(".form__btn--loan");
const btnDeposit = document.querySelector(".form__btn--deposit");
const btnWithdrawal = document.querySelector(".form__btn--withdrawal");
const btnDelete = document.querySelector(".form__btn--delete");
const btnLogout = document.querySelector(".form__btn--logout");
const btnSort = document.querySelector(".btn--sort");

const inputLoginUsername = document.querySelector(".login__input--user");
const inputLoginPin = document.querySelector(".login__input--pin");
const inputTransferTo = document.querySelector(".form__input--to");
const inputTransferAmount = document.querySelector(".form__input--amount");
const inputLoanAmount = document.querySelector(".form__input--loan-amount");
const inputDepositAmount = document.querySelector(
  ".form__input--deposit-amount",
);
const inputWithdrawalAmount = document.querySelector(
  ".form__input--withdrawal-amount",
);
const inputLogoutUsername = document.querySelector(".form__input-logout-user");
const inputLogoutPin = document.querySelector(".form__input-logout-pin");
const inputDeleteUsername = document.querySelector(".form__input-delete-user");
const inputDeletePin = document.querySelector(".form__input-delete-pin");

// Create Username
// ex: Ibrahim Yasser => iy , Mohamed Osama => mo
function CreateUsernames(accts) {
  accts.forEach((acc) => {
    acc.username = acc.owner
      .toLowerCase()
      .split(" ")
      .map((name) => name[0])
      .join("");
  });
}
CreateUsernames(accounts);
// console.log(accounts);

// display date
function formatMovementDate(date) {
  // calculate  the number of days from the day of the operation until now
  const calcDaysPassed = (date1, date2) =>
    Math.round(Math.abs(date2 - date1) / (1000 * 60 * 60 * 24));

  const daysPassed = calcDaysPassed(new Date(), date);
  // console.log(daysPassed);

  if (daysPassed === 0) return "Today";
  if (daysPassed === 1) return "Yesterday";
  if (daysPassed <= 7) return `${daysPassed} days ago`;
  else {
    // const day = `${date.getDate()}`.padStart(2, 0);
    // const month = `${date.getMonth() + 1}`.padStart(2, 0);
    // const year = date.getFullYear();
    // return `${day}/${month}/${year}`;
    // if i want to display dates with locale meaning with the his language write the next line and update the function formatMovementDate(date, locale)
    // return new Intl.DateTimeFormat(locale).format(date);
    return new Intl.DateTimeFormat("en-GB").format(date);
  }
}

// display numbers with locale
function formatCur(value, locale, currency) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency,
  }).format(value);
}

// Display Movements
function displayMovements(account, sorted) {
  containerMovements.innerHTML = "";
  // used slice to take copy of array to still main array not sorted bcs when want to be movements don't be sorted used main array so used copy when i want to be sorted
  var movements = sorted
    ? account.movements.slice().sort((a, b) => a - b)
    : account.movements;
  movements.forEach(function (mov, i) {
    // display date
    var date = new Date(account.movementsDates[i]);
    // if i want to display dates with locale meaning with the his language write the next line
    // var displayDate = formatMovementDate(date, account.locale);
    var displayDate = formatMovementDate(date);
    var type = mov > 0 ? "deposit" : "withdrawal";
    var value = formatCur(mov, account.locale, account.currency);
    var html = `<div class="movements__row">
  <div class="movements__type movements__type--${type}">${i + 1} ${type}</div>
  <div class="movements__date">${displayDate}</div>
  <div class="movements__value">${value}</div>
</div>`;
    // afterbegin => to add new element before the last element (lifo)
    // beforebegin => to add new element after the last element (fifo)
    containerMovements.insertAdjacentHTML("afterbegin", html);
  });
}

// Calculate Income, Outcome And interest
function displayBalance(account) {
  var depositBalance = account.movements
    .filter((mov) => mov > 0)
    .reduce((sum, cur) => sum + cur, 0);
  labelSumIn.textContent = formatCur(
    depositBalance,
    account.locale,
    account.currency,
  );
  var withdrawalBalance = account.movements
    .filter((mov) => mov < 0)
    .reduce((sum, mov) => sum + mov, 0);
  labelSumOut.textContent = formatCur(
    Math.abs(withdrawalBalance),
    account.locale,
    account.currency,
  );
  // take account.movements take only deposit(+) then Calculate the interest rate for each deposit if the interest rate >= 1 take it else don't take it then sum of all the interest rates you took from them
  var interestBalance = account.movements
    .filter((mov) => mov > 0)
    .map((deposit) => (deposit * account.interestRate) / 100)
    .filter((interest, i, arr) => {
      // console.log(arr);
      return interest >= 1;
    })
    .reduce((sum, interest) => sum + interest, 0);
  labelSumInterest.textContent = formatCur(
    interestBalance,
    account.locale,
    account.currency,
  );
}

// Calculate Balance
function displayCurrentBalance(account) {
  account.balance = account.movements.reduce((sum, mov) => sum + mov, 0);
  labelBalance.textContent = formatCur(
    account.balance,
    account.locale,
    account.currency,
  );
}

// Update  All Data
function displayFunctions(account) {
  // display Current Balance
  displayCurrentBalance(account);
  // display Balance => in , out snd interest
  displayBalance(account);
  // display movements
  displayMovements(account);
}

// Set time
// i have 10 minutes to do any action if don't do will logout but if do any action the time begin again start from 10 minutes
function startLogOutTimer() {
  function tick() {
    const min = String(Math.trunc(time / 60)).padStart(2, 0);
    const sec = String(time % 60).padStart(2, 0);

    // In each call, print the remaining time to UI
    labelTimer.textContent = `${min}:${sec}`;

    // When 0 seconds, stop timer and log out user
    if (time === 0) {
      clearInterval(timer);
      labelWelcome.textContent = "Log in to get started";
      labelWelcome.style.color = "#000";
      containerApp.style.opacity = "0";
    }

    // Decrease 1s
    time--;
  }

  // Set time to 10 minutes
  let time = 600;

  // Call tick here to decrease 1s to be 09:59 if delete tick() here the time will start with 10:00
  tick();
  // timer here begin with 09:59
  const timer = setInterval(tick, 1000);

  return timer;
}

// Login Account
var currentAccount, timer;
btnLogin.addEventListener("click", function (e) {
  e.preventDefault();
  currentAccount = accounts.find((acc) => {
    return (
      acc.username === inputLoginUsername.value &&
      acc.pin === Number(inputLoginPin.value)
    );
  });
  // console.log(currentAccount);
  if (currentAccount) {
    // Create current date and time
    // long => write the name of month or week day
    // numeric => just number like 2 or 9 or 12
    // 2-digit => to write the number in 2 digit like 02 or 09
    const now = new Date();
    const options = {
      hour: "numeric",
      minute: "numeric",
      day: "2-digit",
      month: "long",
      year: "numeric",
      weekday: "long",
    };
    labelDate.textContent = new Intl.DateTimeFormat(
      currentAccount.locale,
      options,
    ).format(now);
    // var day = `${now.getDate()}`.padStart(2, 0);
    // var month = `${now.getMonth() + 1}`.padStart(2, 0);
    // var year = now.getFullYear();
    // var hour = `${now.getHours()}`.padStart(2, 0);
    // var minute = `${now.getMinutes()}`.padStart(2, 0);
    // var fullDate = ` ${day}/${month}/${year}, ${hour}:${minute}`;
    // labelDate.textContent = fullDate;
    labelWelcome.textContent = `Welcome ${currentAccount.owner.split(" ")[0]}`;
    labelWelcome.style.color = "#ffb003";
    containerApp.style.opacity = "100";
    inputLoginUsername.value = inputLoginPin.value = "";
    inputLoginPin.blur();
    // Timer
    if (timer) clearInterval(timer);
    timer = startLogOutTimer();
    // Display All Data
    displayFunctions(currentAccount);
  }
});

// Transfer money
btnTransfer.addEventListener("click", function (e) {
  e.preventDefault();
  var transferTo = accounts.find(
    (acc) => acc.username === inputTransferTo.value,
  );
  var transferAmount = Math.floor(inputTransferAmount.value);
  inputTransferTo.value = inputTransferAmount.value = "";
  inputTransferAmount.blur();
  if (
    transferAmount > 0 &&
    transferAmount <= currentAccount.balance &&
    transferTo &&
    transferTo?.username !== currentAccount.username
  ) {
    currentAccount.movements.push(-transferAmount);
    transferTo.movements.push(transferAmount);
    currentAccount.movementsDates.push(new Date().toISOString());
    transferTo.movementsDates.push(new Date().toISOString());
    // reset time
    clearInterval(timer);
    timer = startLogOutTimer();
    // Display All Data
    displayFunctions(currentAccount);
  }
});

// Request Loan
btnLoan.addEventListener("click", function (e) {
  e.preventDefault();
  var amount = Math.floor(inputLoanAmount.value);
  inputLoanAmount.value = "";
  inputLoanAmount.blur();
  if (
    amount > 0 &&
    currentAccount.movements.some((mov) => mov >= amount * 0.1)
  ) {
    currentAccount.movements.push(amount);
    currentAccount.movementsDates.push(new Date().toISOString());
    // reset time
    clearInterval(timer);
    timer = startLogOutTimer();
    // Display All Data
    displayFunctions(currentAccount);
  }
});

// Request Deposit
btnDeposit.addEventListener("click", function (e) {
  e.preventDefault();
  var amount = Math.floor(inputDepositAmount.value);
  inputDepositAmount.value = "";
  inputDepositAmount.blur();
  if (amount > 0) {
    currentAccount.movements.push(amount);
    currentAccount.movementsDates.push(new Date().toISOString());
    // reset time
    clearInterval(timer);
    timer = startLogOutTimer();
    // Display All Data
    displayFunctions(currentAccount);
  }
});

// Request Withdrawal
btnWithdrawal.addEventListener("click", function (e) {
  e.preventDefault();
  var amount = Math.floor(inputWithdrawalAmount.value);
  inputWithdrawalAmount.value = "";
  inputWithdrawalAmount.blur();
  if (amount > 0) {
    currentAccount.movements.push(-amount);
    currentAccount.movementsDates.push(new Date().toISOString());
    // reset time
    clearInterval(timer);
    timer = startLogOutTimer();
    // Display All Data
    displayFunctions(currentAccount);
  }
});

// Logout Account
btnLogout.addEventListener("click", function (e) {
  e.preventDefault();
  if (
    inputLogoutUsername.value === currentAccount.username &&
    Number(inputLogoutPin.value) === currentAccount.pin
  ) {
    inputLogoutUsername.value = inputLogoutPin.value = "";
    inputLogoutPin.blur();
    labelWelcome.textContent = "Log in to get started";
    labelWelcome.style.color = "#000";
    containerApp.style.opacity = "0";
  }
});

// Sort movements
var sorted = false;
btnSort.addEventListener("click", function (e) {
  e.preventDefault();
  // first  the movements not sort then send the function with true to be sorted then make sorted = true bcs next time send function false to don't be sorted, when click on  the button be sorted click again return to main movements don't be sorted
  displayMovements(currentAccount, !sorted);
  sorted = !sorted;
});

// Delete Account
btnDelete.addEventListener("click", function (e) {
  e.preventDefault();
  if (
    inputDeleteUsername.value === currentAccount.username &&
    Number(inputDeletePin.value) === currentAccount.pin
  ) {
    inputDeleteUsername.value = inputDeletePin.value = "";
    inputDeletePin.blur();
    var deleteAccount = accounts.findIndex(
      (acc) => acc.username === currentAccount.username,
    );
    accounts.splice(deleteAccount, 1);
    // console.log(accounts);
    labelWelcome.textContent = `Log in to get started`;
    labelWelcome.style.color = "#000";
    containerApp.style.opacity = "0";
  }
});
