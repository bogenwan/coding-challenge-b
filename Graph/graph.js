class Graph {
  constructor() {
    this.adjacencyList = {}
  };

  addVertex(vertex) {
    if(!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = new Set();
    }
  };

  removeEdge(vertex1, vertex2) {
    this.printGraph();
    console.log('vertex1 ', vertex1);
    console.log('vertex2 ', vertex2);
    this.adjacencyList[vertex1].delete(vertex2);
    this.adjacencyList[vertex2].delete(vertex1);
  }

  removeVertex(vertex) {
    if(!this.adjacencyList[vertex]) {
      return;
    }
    for(let adjacentVertex of this.adjacencyList[vertex]) {
      this.removeEdge(vertex, adjacentVertex);
    }
    delete this.adjacencyList[vertex];
  }

  addEdge(vertex1, vertex2) {
    if(!this.adjacencyList[vertex1]) {
      this.addVertex(vertex1);
    }
    if(!this.adjacencyList[vertex2]) {
      this.addVertex(vertex2);
    }
    this.adjacencyList[vertex1].add(vertex2);
    this.adjacencyList[vertex2].add(vertex1);
  };

  hasEdge(vertex1, vertex2) {
    return this.adjacencyList[vertex1].has(vertex2) && this.adjacencyList[vertex2].has(vertex1);
  }

  printGraph() {
    for(let vertex in this.adjacencyList) {
      console.log(vertex + ' => ' + [...this.adjacencyList[vertex]]);
    }
  };
};



const myGraph = new Graph();

myGraph.addVertex('johnny');
myGraph.addVertex('emily');
myGraph.addVertex('michelle');
myGraph.addVertex('charlene');

myGraph.addEdge('johnny', 'emily');
myGraph.addEdge('emily', 'michelle');
myGraph.addEdge('johnny', 'charlene');
myGraph.addEdge('johnny', 'michelle');

// myGraph.printGraph();

// console.log(myGraph.hasEdge('johnny', 'emily'));
// console.log(myGraph.hasEdge('johnny', 'michelle'));
// console.log(myGraph.hasEdge('charlene', 'emily'));
// console.log(myGraph.hasEdge('charlene', 'michelle'));

// myGraph.removeEdge('johnny', 'emily');

// myGraph.printGraph();

myGraph.removeVertex('johnny');

// myGraph.printGraph();
