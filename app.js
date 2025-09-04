var date = new Date();
console.log(date);


var month =  date.toLocaleString('default', { month: 'long' });
console.log("Current month: " + (month )); // Months are zero-based


var day = date.toLocaleString('default', { weekday: 'long' });
console.log("Current day: " + day); // Days are zero-based, 0 is Sunday



var fun = date.getDay();
if (fun === 0 || fun === 6) {
    console.log("It's Fun day");
} else {
    console.log("looking foeward to the weekend");
}




var date1 = new Date();
var of = date1.getDate();
if (of < 16) {
    console.log("First fifteen days of the month");
} else {
    console.log("Last days of the month");
}




var date2 = new Date();
var ms = date2.getTime();
var min = ms / (1000 * 60);
console.log("Current Date: " + date2);
console.log("Elapsed milliseconds since January 1, 1970: " + ms);
console.log("Elapsed minutes since January 1, 1970: " + min);


var date3 = new Date();
var hr = date3.getHours();
if (hr < 12) {
    console.log("It's AM");
}
else {
    console.log("It's PM");
}


var laterDate = new Date("December 31, 2020");
console.log("Later date: " + laterDate);

var date4 = new Date();
var ram = new Date("June 18, 2015");
var diff = date4 - ram;
var days = diff / (1000 * 60 * 60 * 24);
console.log(Math.floor(days) + " days have passed since 1st Ramadan, 2015");

var date5 = new Date();
var ref = new Date("January 1, 2015");
var diff1 = date5 - ref;
var sec = diff1 / 1000;
console.log("On reference date " + date5 + ", " + Math.floor(sec) + " seconds had passed since beginning of 2015");


var date6 = new Date();
date6.setHours(date6.getHours() - 1);
console.log("Current date: " + new Date());
console.log("1 hour ago, it was " + date6);

var date7 = new Date();
date7.setFullYear(date7.getFullYear() - 100);
alert("Current date: " + new Date() + "\n100 years back, it was " + date7);

var age = prompt("Enter your age:");
var date8 = new Date();
var birthYear = date8.getFullYear() - age;
alert("Your age is: " + age + "\nYour birth year is: " + birthYear);


var date9 = new Date();
var month1 = date9.toLocaleString('default', { month: 'long' });
var units = 410;
var charges = 16;
var netAmount = units * charges;
var latePayment = 350;
var grossAmount = netAmount + latePayment;
document.write("<h1>K-Electric Bill</h1>");
document.write("Customer Name: <b>sir hasan</b><br>");
document.write("Month: <b>" + month1 + "</b><br>");
document.write("Number of grossamount: <b>" + grossAmount + "</b><br>");