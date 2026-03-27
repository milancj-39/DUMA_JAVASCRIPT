// exporting a function to be used in another file
export const myFunction=()=>{
    console.log('Welcome to myFunction')
} 

// create an arrow function to add
export const  add = (num1,num2)=>{
    let answer=num1 + num2
    console.log("The sum of the two numbers is " + answer)
}
add(30,20)