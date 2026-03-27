// functions with parameters
function greet(name){
    console.log("Hello " + name + " !")
}
// calling the function with arguements
greet('Alice')
greet("Jane")


// fucntion myCounty
function myCounty(county){
   console.log('My county is ' + county)
} 

myCounty("kisumu")
myCounty('Nairobi')
myCounty('Turkana')
myCounty('Mombasa')
myCounty('Bomet')

// creating a parameter to add two numbers
function add(num1,num2){
    answer = num1 + num2
    console.log(`The sum is ${answer}`)
    
}
// calling the function
add(10,5)

//subtraction
function subtraction(num1, num2){
    answer= num1 - num2
    console.log(`The difference is ${answer}`)
}

subtraction(55, 20)

// multiplication
function multiplication(num1,num2){
    answer = num1 * num2
    console.log(`The product is ${answer}`)
}

multiplication(20,30)

// simple interest
function simpleinterest(num1,num2,num3){
    answer = num1 * num2/100 * num3
    console.log(`The simpleinterest is ${answer}`)

}
 
simpleinterest(20, 30 ,4)

// area of a trinagle
function area(num1,num2){
    answer=num1/2 * num2
    console.log(`The area of the triangle is ${answer}`)
}
 
area(20, 8)

// area of a circle
function area(pie, num2){
    answer= pie * num2**2
    console.log(`The area of the circle is ${answer}`)
}
area(3.142, 7)

//BODY MASS INDEX
function BMI(weight,height){
    answer= weight * height/2
    console.log(`The body mass index ${answer}`)
}
BMI(90,158)