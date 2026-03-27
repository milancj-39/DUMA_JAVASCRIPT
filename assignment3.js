// find max
//using for loop
let numbers =[10,20,4,45,99,1];
let max =numbers[0];
for (let i = 1;i < numbers.length;i++){
    if (numbers[i]>max){max= numbers[i];}
}
console.log(max)



// while loop
let i =0;
while (i<numbers.lenght){
    if (numbers[i]>max){max=numbers[i];}
    i++;
}
console.log(max)

//multiplication table
//for loop
for (let i=1;i<=10;i++){
    console.log(5*i);
}

// while loop
let b = 1;
while(b<=10){
    let answer=5*b;
    b++;
    console.log(answer);

}

// calling the function
function myCountry(){
    console.log('My country is interesting')
    console.log('there is matatu culture')
    console.log('the landscapes are breathtaking')
    console.log('i am proud to be Kenyan')
    console.log('You are very much welcome to visit')
}
myCountry();