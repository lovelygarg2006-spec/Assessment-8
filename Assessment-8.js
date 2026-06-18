// Q1
// async function hello() {
//   return "Hello World";
// }

// Q2
// async function getUser() {
//   return {
//     id: 1,
//     name: "Lovely"
//   };
// }

// Q3
// async function getProducts() {
//   return ["Laptop", "Mobile", "Tablet"];
// }

// Q4
// async function getDate() {
//   return new Date();
// }

// Q5
// async function getRandomNumber() {
//   return Math.floor(Math.random() * 100);
// }

// Q6
// async function getStudent() {
//   return {
//     rollNo: 101,
//     name: "Lovely",
//     course: "BCA"
//   };
// }

// Q7
// async function getCompany() {
//   return {
//     name: "ABC Pvt Ltd",
//     city: "Delhi"
//   };
// }

// Q8
// async function getCartItems() {
//   return ["Shoes", "Bag", "Watch"];
// }

// Q9

// async function getTotalAmount() {
//   return 2500;
// }

// Q10

// async function testPromise() {
//   return "Success";
// }

// console.log(testPromise());
// Q11
// async function getUser() {
//   return "Lovely";
// }

// async function showUser() {
//   const user = await getUser();
//   console.log(user);
// }

// showUser();

// Q12
// async function getProduct() {
//   return "Laptop";
// }

// async function showProduct() {
//   const product = await getProduct();
//   console.log(product);
// }

// showProduct();

// Q13
// async function getOrders() {
//   return ["Order1", "Order2"];
// }

// async function showOrders() {
//   const orders = await getOrders();
//   console.log(orders);
// }

// showOrders();

// Q14
// async function getPayment() {
//   return "Payment Successful";
// }

// async function showPayment() {
//   const payment = await getPayment();
//   console.log(payment);
// }

// showPayment();

// Q15
// function wait(ms) {
//   return new Promise(resolve => {
//     setTimeout(resolve, ms);
//   });
// }

// Q16
// async function demo() {
//   console.log("Start");

//   await new Promise(resolve =>
//     setTimeout(resolve, 2000)
//   );

//   console.log("End");
// }

// demo();

// Q17
// async function printNumbers() {
//   console.log(1);

//   await new Promise(resolve =>
//     setTimeout(resolve, 1000)
//   );

//   console.log(2);

//   await new Promise(resolve =>
//     setTimeout(resolve, 1000)
//   );

//   console.log(3);
// }

// printNumbers();

// Q18
// async function greeting() {
//   return "Good Morning";
// }

// async function showGreeting() {
//   const msg = await greeting();
//   console.log(msg);
// }

// showGreeting();

// Q19
// async function verifyOTP() {
//   return "OTP Verified";
// }

// async function checkOTP() {
//   const result = await verifyOTP();
//   console.log(result);
// }

// checkOTP();

// Q20
// async function login() {
//   return "Login Successful";
// }

// async function userLogin() {
//   const result = await login();
//   console.log(result);
// }

// userLogin();

// Q21
// async function showError() {
//   throw new Error("Something went wrong");
// }

// async function run() {
//   try {
//     await showError();
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// run();
// Q22
// async function login(username, password) {
//   if (username !== "admin" || password !== "1234") {
//     throw new Error("Invalid Login");
//   }
//   return "Login Successful";
// }

// async function checkLogin() {
//   try {
//     const result = await login("admin", "1234");
//     console.log(result);
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// checkLogin();
// Q23
// async function withdraw(balance, amount) {
//   if (amount > balance) {
//     throw new Error("Insufficient Balance");
//   }
//   return balance - amount;
// }

// async function bank() {
//   try {
//     const result = await withdraw(5000, 2000);
//     console.log("Remaining:", result);
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// bank();
// Q24
// async function payment() {
//   return "Payment Successful";
// }

// async function processPayment() {
//   try {
//     const result = await payment();
//     console.log(result);
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// processPayment();
// Q25
// async function register(name) {
//   if (!name) {
//     throw new Error("Name Required");
//   }
//   return "Registration Successful";
// }

// async function userRegister() {
//   try {
//     const result = await register("Lovely");
//     console.log(result);
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// userRegister();
// Q26
// async function validateEmail(email) {
//   if (!email.includes("@")) {
//     throw new Error("Invalid Email");
//   }
//   return "Valid Email";
// }

// async function checkEmail() {
//   try {
//     const result = await validateEmail("test@gmail.com");
//     console.log(result);
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// checkEmail();
// Q27
// async function validatePassword(password) {
//   if (password.length < 6) {
//     throw new Error("Weak Password");
//   }
//   return "Password Accepted";
// }

// async function checkPassword() {
//   try {
//     const result = await validatePassword("abc123");
//     console.log(result);
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// checkPassword();
// Q28
// async function atm(balance, amount) {
//   if (amount > balance) {
//     throw new Error("Transaction Failed");
//   }
//   return "Cash Withdrawn";
// }

// async function useATM() {
//   try {
//     const result = await atm(10000, 3000);
//     console.log(result);
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// useATM();
// Q29
// async function buyProduct(stock) {
//   if (stock <= 0) {
//     throw new Error("Out of Stock");
//   }
//   return "Purchase Successful";
// }

// async function purchase() {
//   try {
//     const result = await buyProduct(5);
//     console.log(result);
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// purchase();
// Q30
// async function cancelOrder(orderId) {
//   if (!orderId) {
//     throw new Error("Order Not Found");
//   }
//   return "Order Cancelled";
// }

// async function processCancellation() {
//   try {
//     const result = await cancelOrder(101);
//     console.log(result);
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// processCancellation();

//31
// async function login() {
//   return "Login Success";
// }

// async function getUser() {
//   return "Lovely";
// }

// async function getOrders() {
//   return ["Order1", "Order2"];
// }

// async function payment() {
//   return "Payment Done";
// }

// async function process() {
//   const loginResult = await login();
//   console.log(loginResult);

//   const user = await getUser();
//   console.log(user);

//   const orders = await getOrders();
//   console.log(orders);

//   const pay = await payment();
//   console.log(pay);
// }

// process();

//32
// async function selectMovie() {
//   return "Avengers Selected";
// }

// async function bookTicket() {
//   return "Ticket Booked";
// }

// async function movieBooking() {
//   const movie = await selectMovie();
//   console.log(movie);

//   const ticket = await bookTicket();
//   console.log(ticket);
// }

// movieBooking();

//33
// async function orderFood() {
//   return "Pizza Ordered";
// }

// async function deliverFood() {
//   return "Food Delivered";
// }

// async function foodFlow() {
//   console.log(await orderFood());
//   console.log(await deliverFood());
// }

// foodFlow();

//36
// async function getUsers() {
//   return ["User1", "User2"];
// }

// async function getProducts() {
//   return ["Laptop", "Mobile"];
// }

// async function getOrders() {
//   return ["Order1", "Order2"];
// }

// async function loadData() {
//   const result = await Promise.all([
//     getUsers(),
//     getProducts(),
//     getOrders()
//   ]);

//   console.log(result);
// }

// loadData();

//41
// function api1() {
//   return Promise.resolve("Success 1");
// }

// function api2() {
//   return Promise.resolve("Success 2");
// }

// function api3() {
//   return Promise.resolve("Success 3");
// }

// function api4() {
//   return Promise.reject("Failed 4");
// }

// function api5() {
//   return Promise.reject("Failed 5");
// }

// Promise.allSettled([
//   api1(),
//   api2(),
//   api3(),
//   api4(),
//   api5()
// ]).then(console.log);

//45
// function server1() {
//   return new Promise(resolve =>
//     setTimeout(() => resolve("Server 1"), 3000)
//   );
// }

// function server2() {
//   return new Promise(resolve =>
//     setTimeout(() => resolve("Server 2"), 1000)
//   );
// }

// function server3() {
//   return new Promise(resolve =>
//     setTimeout(() => resolve("Server 3"), 2000)
//   );
// }

// Promise.race([
//   server1(),
//   server2(),
//   server3()
// ]).then(console.log);

//46
// function server1() {
//   return Promise.reject("Fail");
// }

// function server2() {
//   return Promise.reject("Fail");
// }

// function server3() {
//   return Promise.resolve("Success");
// }

// Promise.any([
//   server1(),
//   server2(),
//   server3()
// ]).then(console.log);