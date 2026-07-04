class Stack {
  constructor() {
    this.storage = [];
  };

  add(item) {
    this.storage.push(item);
    return 'Item added!';
  };

  pop(item) {
    if(this.storage.length === 0) {
      return 'Stack is empty, nothing to pop!';
    }
    let poppedItem = this.storage.pop();
    return poppedItem;
  };

  readStack() {
    return this.storage;
  };

  stackSize() {
    return this.storage.length;
  };

  clearStack() {
    this.storage = [];
    return 'All items cleared, nothing in stack!';
  }
};

const myStack = new Stack();

//example inputs
// myStack.add(3);
// myStack.add(2);
// myStack.add(1);
// console.log('check myStack:', myStack.readStack());
// console.log('check myStack size:', myStack.stackSize());
// myStack.pop();
// console.log('check myStack:', myStack.readStack());
// console.log('check myStack size:', myStack.stackSize());
// myStack.pop();
// myStack.pop();
// console.log('check myStack:', myStack.readStack());
// console.log('check myStack size:', myStack.stackSize());
// console.log(myStack.pop());
// myStack.add(4);
// myStack.add(5);
// console.log('check myStack:', myStack.readStack());
// myStack.clearStack();
// console.log('check myStack:', myStack.readStack());
// console.log('check myStack size:', myStack.stackSize());
