class MaxHeap {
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

  swap(index1, index2) {
    let temp = this.data[index1];
    this.data[index1] = this.data[index2];
    this.data[index2] = temp;
    console.log('in swap', this.data);
  };

  push(value) {
    let endOfDataArray = this.data.length;
    this.data[endOfDataArray] = value;
    this.heapifyUp();
  };

  heapifyUp() {
    let currentIndex = this.data.length -1;
    while(this.data[currentIndex] > this.data[this.getParentIndex(currentIndex)]) {
      this.swap(currentIndex, this.getParentIndex(currentIndex));

      currentIndex = this.getParentIndex(currentIndex);
    }
  };

  pop() {
    const maxValue = this.data[0];
    this.data[0] = this.data[this.data.length -1];
    this.data.pop();
    this.heapifyDown();
    return maxValue;
  };

  heapifyDown() {
    let currentIndex = 0;

    while(this.data[this.getLeftChildIndex(currentIndex)] !== undefined) {
      let biggerChildIndex = this.getLeftChildIndex(currentIndex);

      if(this.data[this.getRightChildIndex(currentIndex)] !== undefined && this.data[this.getRightChildIndex(currentIndex)] > this.data[this.getLeftChildIndex(currentIndex)]) {
        biggerChildIndex = this.getRightChildIndex(currentIndex);
      }

      if(this.data[currentIndex] < this.data[biggerChildIndex]) {
        this.swap(currentIndex, biggerChildIndex)
        currentIndex = biggerChildIndex;
      } else {
        return;
      }
    }
  };
};



const myMaxHeap = new MaxHeap();

// myMaxHeap.push(25);
// myMaxHeap.push(5);
// myMaxHeap.push(40);
// myMaxHeap.push(70);
// myMaxHeap.push(90);
// myMaxHeap.push(44);

// console.log(myMaxHeap.data);

// myMaxHeap.pop();

// console.log(myMaxHeap.data);
