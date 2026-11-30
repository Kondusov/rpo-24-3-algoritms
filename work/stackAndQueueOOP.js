class Stack{
    constructor(arr){
        this.arr = arr;
    }
    set(item){
        return this.arr.push(item);
    }
    get(){
        return this.arr.pop();
    }
    show(){
        return this.arr;
    }
}
arr1 = [1,2,3];
let my_stack = new Stack(arr1);
console.log(my_stack.set(4));
console.log(my_stack.show());
console.log(my_stack.get());
console.log(my_stack.show());

class Queue{
    constructor(arr){
        this.arr = arr;
    }
    set(item){
        return this.arr.push(item);
    }
    get(){
        return this.arr.shift();
    }
    show(){
        return this.arr;
    }
}
arr2 = [1,2,3];
let my_queue = new Queue(arr2);
console.log(my_queue.set(4));
console.log(my_queue.show());
console.log(my_queue.get());
console.log(my_queue.show());