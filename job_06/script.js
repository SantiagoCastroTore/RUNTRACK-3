function fizzbuzz() {
let numero = 153;
for (let i = 1; i < numero; i++) {
 
            console.log(i);
    if (i % 3) {

     console.log("fizz");
    }  
    else if (i % 5) {

     console.log("buzz");
    }  
     else {

     console.log("Flizbuzz");
    }  
   
}
}

console.log(fizzbuzz());