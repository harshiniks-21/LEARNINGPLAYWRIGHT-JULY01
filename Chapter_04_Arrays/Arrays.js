let scores = new Array(3);
let scores2=new Array(1,2,3);
console.log(scores);
console.log(scores2);

let number = Array.of(10,20,30,40);
console.log(number);
 let fruits = Array.from("hello")
 console.log(fruits);

 let fruitss = ["apple","banana"];
 console.log(fruitss);

 let fruitz = [1,2,3,4]
 console.log(fruitz);

 //Accessing and modifying the array
 //access
 let status=["pass","fail","skip"]
 console.log(status[0]);
 console.log(status[0]);

 
 console.log(status.at(-1));
 console.log(status.at(-2));
 console.log(status.at(-3));

 //modify
 status[1]="Blocked";
 console.log(status);

//push->remove last element
 let num=[1,2,3,4];
 console.log(num);
 num.push(8,9,10);
 console.log(num);
//splice
 num.splice(2,1);
 console.log(num);
 num.splice(2,0,99);
 console.log(num);
 num.splice(2,2,10,20);
 console.log(num);


 //Searching
 let res = ["Pass","Fail","skipped","Error","Retry"]
 console.log(res.indexOf("Fail"));
 console.log(res.indexOf("Retry"));
 console.log(res.includes("Pass"));
  console.log(res.includes("Errr"));


  //find -returns first matching Element
  let no=[12,14,16,18,20]
  console.log(no.find(x => x > 12));
  console.log(no.filter(x => x > 12));
  console.log(no.findIndex(n => n > 12));
  console.log(no.findLast(n => n> 10));  
   console.log(no.findLastIndex(n => n> 10)); 

   //how to Iterate over an elements.


   let tests = ["Login","Navigate","Logout"]
for(let i=0;i<tests.length;i++)
{
    console.log(tests[i]);
}
console.log("-----------");
//in case of we are not taking a  variable but in case of in we are taking a variable
for(test of tests)
{
    console.log(test);
}

console.log("-----------");
tests.forEach((test , index) => {
    console.log(test, index);
})

let student = ["Harshini","anita","Aishu"]
for(let stu in student){
    console.log(stu," -> ",student[stu]);
}


//IQ's
let score = [45,50,55,60,65,70];
let grades = score.map(s => s > 60 ? "Pass" : "Fail");
console.log(grades);
 let fil=score.filter(s => s>60);
 console.log(fil);

 //reduce-accumulates to a single Value.
 let total = score.reduce((a,b) => a + b, 0);
 console.log(total);
//flat-flattens nested arrays
 let nested = [[1,2],[3,4],[5,6]]
 console.log(nested.flat());