export default class Queue {
  constructor() {
    this.storage = {};
    this.tailTracker = 0;
    this.headTracker = 0;
    this.totalLength = 0;
  };

  enqueue(item) {
    this.storage[this.tailTracker] = item;
    this.tailTracker++; //It's like taking a number and wait in line, the number increase.
    this.totalLength++;
    return 'item queued';
  };

  dequeue() {
    if(this.totalLength === 0) {
      return 'queue is empty, nothing to dequeue!';
    }

    let dequeuedItem = this.storage[this.headTracker];
    delete this.storage[this.headTracker];
    this.headTracker++; //After the head removed, call the next ticket number which is higher number.
    this.totalLength--;

    if(this.totalLength === 0) {
      this.storage = {};
      this.tailTracker = 0;
      this.headTracker = 0;
      this.totalLength = 0;
    }

    return dequeuedItem;
  };

  readQueue() {
    return this.storage;
  };

  isEmpty() {
    return this.totalLength === 0;
  };

  clearQueue() {
    this.storage = {};
    return 'All queued items has been deleted, nothing in queue!';
  };
};

const myQueue = new Queue;

//example inputs
// myQueue.enqueue('cat');
// myQueue.enqueue('dog');
// myQueue.enqueue('hamster');
// console.log(myQueue.readQueue());
// myQueue.dequeue();
// console.log(myQueue.readQueue());
// myQueue.enqueue('bird');
// myQueue.enqueue('fish');
// console.log(myQueue.readQueue());
// myQueue.dequeue();
// myQueue.dequeue();
// console.log(myQueue.readQueue());
// myQueue.dequeue();
// console.log(myQueue.dequeue());
// console.log(myQueue.dequeue());
// console.log(myQueue.readQueue());
// myQueue.enqueue('car');
// myQueue.enqueue('boat');
// console.log(myQueue.readQueue());
// myQueue.clearQueue();
// console.log(myQueue.readQueue());
// myQueue.enqueue('plane');
// myQueue.enqueue('kite');
// console.log(myQueue.readQueue());
