let score=90;
if(score>=90)
{
    console.log("A grade");
}
else if(score>=80)
{
    console.log("B grade");
}
else if(score>=70)
{
    console.log("C grade");
}
else if(score>=60)
{
    console.log("D grade");
}
else{
    console.log("F grade");
}




/* real example of If/ else if/ else statement */
let statuscode=200;
if(statuscode===200)
{
    console.log("OK");
}
else if(statuscode===404)
{
    console.log(" API Not Found");
}
else{
    console.log("Internal Server Error");
}


if ("hello") console.log("String is truthy"); // "hello" = truthy

if (42) console.log("Number is truthy");

if ({}) console.log("Empty object is truthy!");

if ([]) console.log("Empty array is truthy!");

// false results

if ("") console.log("Won't print");  // "" -> falsy result

if (null) console.log("Won't print");

if (undefined) console.log("Won't print");

if (NaN) console.log("Won't print");

if (0) console.log("Won't print"); 


//----//
let username ="Dev";
let password="secure123";
let isAccountLocked=true;

if((username==="Dev" && password==="secure123" && isAccountLocked))
{
    console.log("Allowed to Enter");
}
else
{
    console.log(" Not Allowed to Enter");
}
//IQ's

//single if is allowed
if(true)
{

}

//Even or Odd
let n=4;
if(n%2==0)
{
    console.log(n + " is even no");
}
else
{
     console.log(n + " is odd no");
}


//student Grade calculation
let marks=85;
if(marks>=90)
{
    console.log("A grade");
}
else if(marks>=80 && marks<=89)
{
    console.log("B grade");
}
else if(marks>=70 && marks<=79)
{
console.log("C grade");
}
else if(marks>=60 && marks<=69)
{
    console.log("D grade");
}
else
{
    console.log("Fail");
}


//Leap year

let year=2025;
if((year % 4 === 0 && year % 100!==0|| year % 400 === 0))
{
    console.log(year + " is a leap year");
}
else
{
    console.log(year + " is  not a leap year");
}
