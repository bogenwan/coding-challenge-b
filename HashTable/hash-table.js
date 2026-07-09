class HashTable {
  constructor(size = 10) {
    this.table = new Array(size).fill().map(() => []);
    this.size = size;
  };

  _hash(key) {
    let hash = 0;
    for(let i = 0; i < key.length; i++) {
      hash += key.charCodeAt(i);
    }
    return hash % this.table.length;
  };

  set(key, value) {
    const index = this._hash(key);
    const bucket = this.table[index];
    if(!bucket) {
      bucket.push([key, value]);
    } else {
      const sameKeyItem = bucket.find((item) => item[0] === key);
      if(sameKeyItem) {
        sameKeyItem[1] = value;
      } else {
        bucket.push([key, value]);
      }
    }
    this.size++;
  }

  get(key) {
    const index = this._hash(key);
    const bucket = this.table[index];
    if(bucket) {
      const sameKeyItem = bucket.find(item => item[0] === key);
      if(sameKeyItem) {
        return sameKeyItem[1];
      }
    }
    return undefined;
  };

  remove(key) {
    const index = this._hash(key);
    const bucket = this.table[index];
    if(bucket) {
      const sameKeyItem = bucket.find(item => item[0] === key);
      if(sameKeyItem) {
        bucket.splice(bucket.indexOf(sameKeyItem), 1);
      }
    }
    this.size--;
  };

  display() {
    for(let i = 0; i < this.table.length; i++) {
      if(this.table[i]) {
        console.log(i, this.table[i]);
      }
    }
  }
};

const myHashTable = new HashTable(20);

// myHashTable.set('honda', 'civic');
// console.log(myHashTable.get('honda'));
// myHashTable.set('infiniti', 'g37');
// console.log(myHashTable.get('infiniti'));
// myHashTable.remove('honda');
// console.log(myHashTable.get('honda'));
// console.log(myHashTable.get('infiniti'));
// myHashTable.set("Spain", 110);
// myHashTable.set("ǻ", 192);
// console.log(myHashTable.get("Spain"));
// console.log(myHashTable.get("ǻ"));
// myHashTable.display();
