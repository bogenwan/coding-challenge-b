class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  };
};

class LinkedList {
  constructor() {
    this.head = null
    this.size = 0;
  };

  prepend(value) {
    let newNode = new Node(value);
    let current = this.head;
    this.head = newNode;
    newNode.next = current;
    this.size++;
  };

  append(value) {
    let newNode = new Node(value);
    let current = this.head;
    while(current.next) {
      current = current.next;
    }
    current.next = newNode;
    this.size++;
  };

  insertAt(value, position) {
    let newNode = new Node(value);
    let current = this.head;
    let previous = null;
    let counter = 0;
    if(position === 0) {
      this.head = newNode;
      newNode.next = current;
      return;
    }
    while(current && counter < position) {
      previous = current;
      current = current.next;
      counter++;
    }
    previous.next = newNode;
    newNode.next = current;
  };

  removeAt(position) {
    let current = this.head;
    let previous = null;
    let counter = 0;
    if(position === 0) {
      this.head = this.head.next;
      return;
    }
    while(current && counter < position) {
      previous = current;
      current = current.next;
      counter++;
    }
    previous.next = current.next;
  };

  clearList() {
    this.head = null;
    this.size = 0;
  };

  getLength() {
    return this.size;
  };

  printList() {
    let current = this.head;
    let list = '';
    while(current) {
      list += current.value + '->';
      current = current.next;
    }
    list += 'null';
    return list;
  }
};

const myLinkedList = new LinkedList();

//example inputs
// myLinkedList.prepend('car');
// myLinkedList.prepend('ship');
// myLinkedList.prepend('plane');
// myLinkedList.prepend('boat');
// console.log(myLinkedList.printList());
// myLinkedList.clearList();
// console.log(myLinkedList.getLength());
// console.log(myLinkedList.printList());
// myLinkedList.prepend('cat');
// myLinkedList.prepend('dog');
// myLinkedList.prepend('fish');
// myLinkedList.append('bird');
// console.log(myLinkedList.getLength());
// console.log(myLinkedList.printList());
// myLinkedList.insertAt('mouse', 3);
// console.log(myLinkedList.getLength());
// console.log(myLinkedList.printList());
// myLinkedList.removeAt(4);
// console.log(myLinkedList.getLength());
// console.log(myLinkedList.printList());
