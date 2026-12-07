function keepBagWith(bag, items){
    items = items.sort((a,b)=> b-a); // [8,8,3,2];
    let addItemsToBag = [];
    for(i=0; i< items.length; i++){
        if(items[i]<= bag){
            addItemsToBag.push(items[i]);
            bag -= items[i];
            if(bag == 0) return addItemsToBag;
            // bag == 0? i=items.length:0;
        }
    }
    return `Заполнено предметами: ${addItemsToBag}- осталось заполнить 
    ${bag} литров`;
}

let bag = 20;
let items = [3,8,2,8,2];
console.log(keepBagWith(bag, items));
