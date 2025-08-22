// let a = 10;

// let b = 11;

// let res = a == b ? "Correct" : "Incorrect";

// console.log(res);


// let x = 5;

// if (x > 10) {
//     console.log("correct greater than 10");
    
// } else if (x === 10) {
//     console.log("equal to 10");
    
// } else {
//     console.log("less than 10");
    
// }   


// let day =  parseInt(prompt("enter your number"));
// let days;


// switch (day) {
//     case 1:
//         days = 'Monday'
//         break;

//          case 2:
//         days = 'Tuesday'
//         break;
        
//         case 3:
//         days = 'Wednesday'
//         break;
        
//         case 4:
//         days = 'Thrusday'
//         break; 
        
//         case 5:
//         days = 'Friday'
//         break;
        
//         case 6:
//         days = 'Saturday'
//         break;

//         case 7:
//         days = 'Sunday'
     
//     default:
//         days = "Invalid Number"
//         break;

// }

// console.log(days);




// let month = parseInt(prompt("enter your number"));
// let months;

// switch (month) {
//     case 1:
//         months = "January"
//         break;

//     case 2:
//         months = "Febraury"
//         break;
//    case 3:
//         months = "March"
//         break;
//    case 4:
//         months = "April"
//         break;
//    case 5:
//         months = "May"
//         break;
//    case 6:
//         months = "June"
//         break;
//    case 7:
//         months = "July"
//         break;
//    case 8:
//         months = "August"
//         break;
//    case 9:
//         months = "September"
//         break;
//    case 10:
//         months = "October"
//         break;
//    case 11:
//         months = "November"
//         break;
//    case 12:
//         months = "December"
//         break;

//     default:
//         months = "Invaild Number"
//         break;
// }

// console.log(months);


let marks = 10;

let grade;

switch (true) {
    case marks >= 0 && marks <= 10:
        grade = "A"
        break;
     
     case marks >= 11 && marks <= 20:
        grade = "B"
        break;

    case marks >= 21 && marks <= 30:
        grade = "C"
        break;

    ;case marks >= 31 && marks <= 40:
        grade = "D"
        break;

    case marks >= 41 && marks <= 50:
        grade = "E"
        break;

    default:
        grade = "Invalid Number"
        break;
}

console.log(grade);
