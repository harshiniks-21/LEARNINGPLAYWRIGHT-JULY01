var browser="chrome";
var browser="firefox";//redeclaration is allowed with var   
console.log(browser);//redeclaration is allowed with var, so the value of browser will be firefox
browser="safari";//reassignment is allowed with var
console.log(browser);
//-----------let and const----------------
let browser1="chrome";
//let browser1="firefox";//redeclaration is not allowed with let
console.log(browser1);
browser1="safari";//reassignment is allowed with let
console.log(browser1);

function block()
{
    let browser1="fire";//this is a local variable, so it will not affect the global variable browser1   
    console.log(browser1);
    }

block();



//-------- var FunctionScope-----------
var z=10;
console.log(z);
 function printHi()
 {
    console.log("Hello");
    var z=20;
    console.log(z);

        if(true)
            {
                 var z=30;
                console.log(z);
            }
            console.log("F->" + z);
            
        }
        console.log("G->" + z);
        printHi();

//------------let variable functionscope------------


    let z1=100;
console.log(z1);
 function printHello()
 {
    console.log("Hellooooooooooooo");
    let z1=200;
    console.log(z1);

        if(true)
            {
                 let z1=300;
                console.log(z1);
            }
            console.log("F1->" + z1);
            
        }
        console.log("G->" + z1);
        printHello();


        //-------------hoisting with var-----------
        console.log(p);//undefined
        var p=10;   
        console.log(p);//10
    