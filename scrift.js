function sum0fnums(x, y){
    return x * y;
}



console.log(sum0fnums(3, 4));



function chekage(age) {
    if(age >= 18){
        return"შენ ხარ  სრულწლოვანი";
    } else {
            return "შენ ხარ არა სრულწლოვანი";
         }
    }
    
    console.log(chekage(18));
    

function add(nam1){
    if ( nam1 %2===0){
        return"ეს რიცხვი ლუწია";
    }
    else{
        return"ეს რიცხვი არ არის ლუწი";
    }
}
console.log(add(11));


function Name(dayNumber) {
    switch (dayNumber) {
        case 1:
            return "ორშაბათი";
        case 2:
            return "სამშაბათი";
        case 3:
            return "ოთხშაბათი";
        case 4:
            return "ხუთშაბათი";
        case 5:
            return "პარასკევი";
        case 6:
            return "შაბათი";
        case 7:
            return "კვირა";
    }
}

console.warn(Name(1));
console.warn(Name(2));
console.warn(Name(3));
console.warn(Name(4));
console.warn(Name(5));
console.warn(Name(6));
console.warn(Name(7));


function  number(a, b) {
    if (a > b) {
        return "პირველი რიცხვი უფრო დიდია";
    } else if (a < b) {
        return "მეორე რიცხვი უფრო დიდია";
    } else {
        return"ორივე রიცხვი ტოლია";
    }
}

console.log(number(7, 4));




function calculator(a, b, operator) {
    switch (operator) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            if (b === 0) {
                return "ნაწილება ნულზე შეუძლებელია!";
            }
            return a / b;
        default:
            return "არასწორი ოპერატორი!";
    }
}
console.log(calculator(15, 2, "+"));
console.log(calculator(17, 5, "*"));




//veeeeerr gavige 7


//VERCCCC 8




function Number(num1) {
  if (num1 > 5) {
    return "რიცხვი დადებითია";
  } else if (num1 < 5) {
    return "რიცხვი უარყოფითია";
  } else {
    return "რიცხვი ნულია";
  }
}



console.log(Number(10));




function Name(dayNumber) {
    switch (dayNumber) {
        case 1:
            return "იანვარი";
        case 2:
            return "თებერვალი";
        case 3:
            return "მარტი";
        case 4:
            return "აპრილი";
            case 5:
            return"მაისი"
        
        case 6:
            return "ინივის";
        case 7:
            return "ივლისი";
        case 8:
            return "აგვისტო";
    
        case 9:
            return"სექტებერი"
             case 10:
            return"ოქტობერი"
    case 11:
            return"ნოებერი"
            case 12:
            return"დეკებერი"
            
    }
}


console.error(Name(1));
console.error(Name(2));
console.error(Name(3));
console.error(Name(4));
console.error(Name(5));
console.error(Name(6));
console.error(Name(7));
console.error(Name(8));
console.error(Name(9));
console.error(Name(10));
console.error(Name(11));
console.error(Name(12));

    
function number(num) {
  if (num >= 5) {
    return num * 10;
  } else {
    return "რიცხვი მცირეა";
  }
}

console.log (number(5))




function Name(sesson){
    switch (sesson){
    case 1:
        return "გაზაფხული"
          case 2:
        return "ზაფხული"
          case 3:
        return "შემოდგომა"
          case 4:
        return "ზამთარი"
    }
}
console.warn(Name(1));
console.warn(Name(2));
console.warn(Name(3));
console.warn(Name(4));


function checkPrice(nam1) {
  if (nam1 > 100) {
    return "ფასი მაღალია";
  } else {
    return "ფასი ნორმალურია";
  }
}

console.log(checkPrice(101))

//14 verdavwere


//15 da eseccc