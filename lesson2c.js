// else if statements

let age = 17;

if (age < 14){
    console.log('You are too young to watch this movie')
}
else if (age >= 14 && age <= 18 ){
    console.log("You can watch the movie with parental guidance")
}
else if ( age >=18 && age <= 40){
    console.log("you can watch the movie")
}
else{
    console.log("You are above 40, this movie is for younger people")
}