function balancedString(str){
    let arr_str = str.split('');
    let balanced_square = 0;
    let balanced_circle = 0;
    let balanced_shaped = 0;
    let arrOpen = [];
    let arrClose = [];
    for(let i = 0; i < arr_str.length; i++){
        if(arr_str[i] == '('){
            balanced_circle +=1;
            arrOpen.push(arr_str[i]);
        }
        else if(arr_str[i] == '['){
            balanced_square +=1;
            arrOpen.push(arr_str[i]);  // sdjoisd ( sdsd {dssd} sscd )
        }
        else if(arr_str[i] == '{'){
            balanced_shaped +=1;
            arrOpen.push(arr_str[i]);
        }

        else if(arr_str[i]==')'){
            if(balanced_circle == 0) return "Дисбаланс in for";
            balanced_circle -=1;
            arrClose.push(arr_str[i]);
        }
        else if(arr_str[i]==']'){
            if(balanced_square == 0) return "Дисбаланс in for";
            balanced_square -=1;
        }
        else if(arr_str[i]=='}'){
            if(balanced_shaped == 0) return "Дисбаланс in for";
            balanced_shaped -=1;
        }
    }
    if(balanced_circle == 0 && balanced_shaped == 0 && balanced_square ==0){
        return "Баланс";
    }else{
        return "Дисбаланс";
    }
}

let str = "Привет {}мир (Абоба)";

console.log(balancedString(str));