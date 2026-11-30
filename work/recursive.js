function summ(arr, index=0){
    if(index == arr.length){
        return 0;
    }else{
        return arr[index] + summ(arr, index+1);
    }
}
let arr1 = [1,2,3,4,5];
console.log(summ(arr1));