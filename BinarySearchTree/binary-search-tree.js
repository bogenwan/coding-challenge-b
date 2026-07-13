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
};

const myBST = new BinarySearchTree();

myBST.insert(10);
myBST.insert(5);
myBST.insert(3);
myBST.insert(15);
myBST.insert(7);

console.log(JSON.stringify(myBST));
