function stack(arr, item=false, get=false){
    if(get){
        return console.log(arr.pop());
    }else{
        return console.log(arr.push(item));}
}
arr1 = [1,2,3];
console.log(stack(arr1, 4));
console.log(stack(arr1, undefined, true));
function queue(arr, item=false, get=false){
    if(get){
        return console.log(arr.shift());
    }else{
        return console.log(arr.push(item));}
}