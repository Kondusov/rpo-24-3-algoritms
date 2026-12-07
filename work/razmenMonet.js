function exchaenger(banknote, coins){
    items = coins.sort((a,b)=> b-a); // [8,3,2];
    let addCoinsToBancnote = [];
    for(i=0; i< items.length; i++){
        while(items[i]<= banknote){
            addCoinsToBancnote.push(items[i]);
            banknote -= items[i];
            if(banknote == 0) return addCoinsToBancnote;
        }
    }
    return `Разменяно монетами: ${addCoinsToBancnote}- осталось разменять 
    ${banknote}`;
}

let banknote = 20;
let coins = [3,8,2];
console.log(exchaenger(banknote, coins));
