// function greet(name){
//     console.log("Hello"+name);
// }

// function processUser(callback){
//     callback("Kamlesh");
// }

// processUser(greet);



// function calculate(a,b,operation){
//     operation(a.b);
// }

// function add(x,y){
//     console.log(x+y);
// }

// calculate(10,20,add);


function calculate(a,b,callback){
    callback(a,b);
}
function addition(a,b){
    console.log(a+b);
}

calculate(10,20,addition);