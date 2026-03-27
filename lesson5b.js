// arrow functions with parameters in javascript
const greet = (names) => {
    console.log('Hello' + names + '!')
}

// calling the function using the variableName
greet ("Alice")
greet('Bob')

// function 2 with parameters
const myCounty = (county) =>{
    console.log(`My county is ${county}!`)
}
myCounty("kisumu")
myCounty('Nakuru')
myCounty('Bomet')
myCounty('Turkana')
myCounty('Mombasa')


// function 3
const sum =(num1,num2) => {
    let answer= num1 + num2
    console.log(`The sum of two numbers is: ${answer}`)
}
sum(24,100)

// function for subtraction
const subtraction = (num1,num2)=>{
    let answer= num1 - num2
    console.log(`The difference between the two numbers is: ${answer}`)
}
subtraction(500,360)

// multiplication
const multiplication = (num1,num2)=>{
    let answer= num1 * num2
    console.log(`The product of the two numbers is: ${answer}`)
}
multiplication(20,30)

// simpleinterest
const simpleinterest= (principle,rate,time)=>{
    let answer= principle * rate/100 * time
    console.log(`The simpleinterest is :${answer}`) 
}
simpleinterest(23500,30,6)

