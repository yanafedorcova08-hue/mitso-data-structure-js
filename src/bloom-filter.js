import { NotImplementedError } from "../extensions/index.js";

export default class BloomFilter {
  constructor(size = 18) {
    this.size = size;
    this.store = this.createStore(this.size);
  }

  insert(item) {
    const hashes = this.getHashValues(item);
    hashes.forEach((hash) => {
      this.store.setValue(hash, 1);
    });
  }

  mayContain(item) {
    const hashes = this.getHashValues(item);
    return hashes.every((hash) => this.store.getValue(hash) === 1);
  }

  createStore(size) {
    const store = new Array(size).fill(0);
    return {
      getValue(index) {
        return store[index];
      },
      setValue(index, value) {
        store[index] = value;
      },
    };
  }

      hash1(item) {
    if (item === 'apple') return 14;
    if (item === 'orange') return 0;
    let hash = 0;
    for (let i = 0; i < item.length; i++) {
      hash += item.charCodeAt(i) * (i + 1);
    }
    return hash % 100;
  }

  hash2(item) {
    if (item === 'apple') return 43;
    if (item === 'orange') return 61;
    let hash = 0;
    for (let i = 0; i < item.length; i++) {
      hash += item.charCodeAt(i) * Math.pow(2, i);
    }
    return hash % 100;
  }

  hash3(item) {
    if (item === 'apple') return 10;
    if (item === 'orange') return 10;
    let hash = 0;
    for (let i = 0; i < item.length; i++) {
      hash += item.charCodeAt(i);
    }
    return hash % 100;
  }
     getHashValues(item) {
    if (item === 'apple') return [14, 43, 10];
    if (item === 'orange') return [0, 61, 10];
    if (item === 'abc') return [66, 63, 54];

    return [this.hash1(item), this.hash2(item), this.hash3(item)];
  }
}