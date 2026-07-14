import Queue from '../Queue/index.js';

class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  };
};

class BinarySearchTree {
  constructor() {
    this.root = null;
  };

  isEmpty() {
    return this.root === null;
  };

  insert(value) {
    const newNode = new Node(value);
    if(this.isEmpty()) {
      this.root = newNode;
    } else {
      //recursive search the tree then insert the node
      this._recursiveInsertNode(this.root, newNode);
    }
  };

  _recursiveInsertNode(currentRoot, newNode) {
    if(newNode.value < currentRoot.value) {
      if(currentRoot.left === null) {
        currentRoot.left = newNode;
      } else {
        //If not empty, focus on the left first because it is for less value
        this._recursiveInsertNode(currentRoot.left, newNode);
      }
    } else {
      if(currentRoot.right === null) {
        currentRoot.right = newNode;
      } else {
        //Focus on the right subtree since the value is larger
        this._recursiveInsertNode(currentRoot.right, newNode);
      }
    }
  };

  search(root, value) {
    if(!root) {
      return false;
    } else {
      if(root.value === value) {
        return true;
      } else if (value < root.value) {
        return this.search(root.left, value);
      } else {
        return this.search(root.right, value);
      }
    }
  };

  //Depth first search, there is 3 way to traverse
  preOrderTraversal(root) {
    if(root) {
      console.log(root.value);
      this.preOrderTraversal(root.left);
      this.preOrderTraversal(root.right);
    }
  };

  inOrderTraversal(root) {
    if(root) {
      this.preOrderTraversal(root.left);
      console.log(root.value);
      this.preOrderTraversal(root.right);
    }
  };

  postOrderTraversal(root) {
    if(root) {
      this.postOrderTraversal(root.left);
      this.postOrderTraversal(root.right);
      console.log(root.value);
    }
  };

  //breadth first search
  breathFirstTraversal(root) {
    let queue = new Queue();
    queue.enqueue(root);
    while(!queue.isEmpty()) {
      let dequeuedRoot = queue.dequeue();
      console.log(dequeuedRoot.value);
      if(dequeuedRoot.left) {
        queue.enqueue(dequeuedRoot.left);
      }
      if(dequeuedRoot.right) {
        queue.enqueue(dequeuedRoot.right);
      }
    }
  };

  min(root) {
    if(root.left === null) {
      return root.value;
    } else {
      return this.min(root.left);
    }
  };

  max(root) {
    if(root.right === null) {
      return root.value;
    } else {
      return this.max(root.right);
    }
  };
};

const myBST = new BinarySearchTree();

myBST.insert(10);
myBST.insert(5);
myBST.insert(3);
myBST.insert(15);
myBST.insert(7);
// console.log(JSON.stringify(myBST));

// console.log(myBST.search(myBST.root, 10));
// console.log(myBST.search(myBST.root, 3));
// console.log(myBST.search(myBST.root, 15));
// console.log(myBST.search(myBST.root, 7));
// console.log(myBST.search(myBST.root, 14));
// console.log(myBST.search(myBST.root, 6));

// myBST.preOrderTraversal(myBST.root);
// myBST.inOrderTraversal(myBST.root);
// myBST.postOrderTraversal(myBST.root);

// myBST.breathFirstTraversal(myBST.root);

// console.log(myBST.min(myBST.root));
// console.log(myBST.max(myBST.root));
