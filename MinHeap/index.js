class MinHeap {
  constructor() {
    this.data = [];
  };

  getParentIndex(index) {
    return Math.floor((index -1) / 2);
  };

  getLeftChildIndex(index) {
    return (index * 2) + 1;
  };

  getRightChildIndex(index) {
    return (index * 2) + 2;
  };

  hasParent(index) {
    return this.getParentIndex(index) >= 0;
  }

  hasLeftChild(index) {
    return this.getLeftChildIndex(index) < this.data.length;
  };

  hasRightChild(index) {
    return this.getRightChildIndex(index) < this.data.length;
  };

  swap(index1, index2) {
    const temp = this.data[index1];
    this.data[index1] = this.data[index2];
    this.data[index2] = temp;
  };

  push(value) {
    this.data.push(value);
    this.heapifyUp();
  };

  heapifyUp() {
    let currentIndex = this.data.length - 1;
    while(this.hasParent(currentIndex) && this.data[currentIndex] < this.data[this.getParentIndex(currentIndex)]) {
      this.swap(currentIndex, this.getParentIndex(currentIndex));

      currentIndex = this.getParentIndex(currentIndex);
    }
  };

  pop() {
    let minValue = this.data[0];
    this.data[0] = this.data[this.data.length - 1];
    this.data.pop();
    this.heapifyDown();

    return minValue;
  };

  heapifyDown() {
    let currentIndex = 0;
    while(this.hasLeftChild(currentIndex)) {
      let smallestChildIndex = this.getLeftChildIndex(currentIndex);

      if(this.hasRightChild(currentIndex) && this.data[this.getRightChildIndex(currentIndex)] < this.data[smallestChildIndex]) {
        smallestChildIndex = this.getRightChildIndex(currentIndex);
      }

      if(this.data[smallestChildIndex] < this.data[currentIndex]) {
        this.swap(currentIndex, smallestChildIndex);
        currentIndex = smallestChildIndex;
      } else {
        return;
      }
    }
  };
};


const myMinHeap = new MinHeap();

// myMinHeap.push(25);
// myMinHeap.push(5);
// myMinHeap.push(40);
// myMinHeap.push(70);
// myMinHeap.push(90);
// myMinHeap.push(44);

// console.log(myMinHeap.data);

// myMinHeap.pop();

// console.log(myMinHeap.data);

// myMinHeap.pop();

// console.log(myMinHeap.data);
