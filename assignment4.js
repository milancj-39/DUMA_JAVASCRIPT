// loop number 1-30
// if the number is divisible by 3 and 5 print fizzb uzz
function fizzbuzz(){
for (let a =1;a<=30;a++){
   if (a%3 ==0 && a%5 == 0 ){
 console.log('fizzbuzz')
}  
//it is divisble by 3 print fuzz
else if(a%3 == 0){
    console.log('fizz')
}

//if it is divisible by 5 print buzz
else if(a%5==0){
    console.log('buzz')
}


else {
    console.log(a)
}}}

fizzbuzz()