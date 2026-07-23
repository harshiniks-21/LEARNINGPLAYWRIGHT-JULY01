for (let somya = 0; somya < 10; somya++) {

    console.log(somya);

}

console.log("*********");
for (let i = 0; i < 5; ++i) {

    console.log(i);

}
console.log("*********");
attempt=0;
while(attempt<3)
{
    console.log(attempt);
    attempt++;
}

console.log("*********");
let a=10;
while(a<10)
{
    console.log("HI");
    a++;
}

//DO_WHILE
do{
    console.log("HI");
    a++;
}while(a<10)
//Automation usage
let retry=0;
    do{
        console.log("Execute a code..!");
        console.log("Retrying a code", retry);
        retry++;
    }while(retry<3);

//Practice question
for(let i=0;i<3;i++)
{
    if(i===1) continue;
    console.log(i);
    
}
//fizz-buzz

let num=101;
if(num%3===0)
{
    console.log("FIZZ");
}
else if(num%5===0)
{
    console.log("BUZZ");
}
else if (num%3===0 && num%5===0)
{
     console.log("FIZZ-BUZZ");
}
else
{
    console.log(num);
}