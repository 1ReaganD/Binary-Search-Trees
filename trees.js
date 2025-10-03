import { removeDuplicates, divide } from "./merge.js"

class Node {
  constructor(data) {
    this.data = data;
    this.right = null;
    this.left = null;
  }
}

export class Tree {
  constructor(array) {
    var arr = divide(array)
    arr = removeDuplicates(arr)
    this.root = this.buildTree(arr, 0, arr.length - 1)
    this.counter = 0;
    this.newELementArray = [];
  }

  buildTree(arr, start, end) {
    if (start > end) return null;

    let mid = start + Math.floor((end - start) / 2);

    let root = new Node(arr[mid]);

    root.left = this.buildTree(arr, start, mid - 1)

    root.right = this.buildTree(arr, mid + 1, end)

    return root;
  }

  insert(node, value) {
    if (node === null) return new Node(value);

    if (value < node.value) {
      node.left = this.insert(node.left, value);
    } else {
      node.right = this.insert(node.right, value);
    }
    return node;
  }

  deleteNode(root, value) {
    // console.log(root.data)
    if (root === null) return null;

    if (value < root.data) {
      root.left = this.deleteNode(root.left, value);
    } else if (value > root.data) {
      root.right = this.deleteNode(root.right, value);
    } else {

      //no children
      if (root.left === null && root.right === null) {
        return null;
      }
      // one child
      if (root.right === null) {
        return root.left;
      }
      if (root.left === null) {
        return root.right;
      }

      //With two children
      var successor = this.lowestNode(root.right)

      root.data = successor.data;
      root.right = this.deleteNode(root.right, successor.data)
    }

    return root;
  }

  lowestNode(root) {

    if (root === null) return root;

    var current = root
    while (current.left != null) {
      current = current.left
    }
    return current;
  }

  findWithRoot(root, x) {
    if (root === null) return null;

    // console.log(x)
    if (x === root.data) {
      return root;
    }

    if (x < root.data) {
      var y = this.findWithRoot(root.left, x)
    } else {
      var y = this.findWithRoot(root.right, x)
    }
    return y
  }

  find(x) {
    return this.findWithRoot(this.root, x);
  }

  levelOrderTransversal(callback) {
    if (!this.root) return "Tree is empty";

    if (!callback) {
      throw new Error("You should provide a callback")
    }

    const result = [];
    const queue = [this.root];

    while (queue.length > 0) {
      const currentNode = queue.shift();
      callback("It touches each and every node" + " " + currentNode.data)
      result.push(currentNode.data)

      if (currentNode.left) {
        queue.push(currentNode.left)
      }
      if (currentNode.right) {
        queue.push(currentNode.right)
      }
    }
    return result;
  }

  preorder(node, callback) {
    if (node === null) return;

    if (!callback) {
      throw new Error("You should provide a callback")
    }

    callback("It touches each and every node" + " " + node.data)

    this.preorder(node.left, callback)
    this.preorder(node.right, callback)
  }

  inOrderTraversal(node, callback) {
    if (node === null) return;

    if (!callback) {
      throw new Error("You should provide a callback")
    }

    this.inOrderTraversal(node.left, callback)
    callback("It touches each and every node" + " " + node.data)
    this.inOrderTraversal(node.right, callback)
  }

  postOrder(node, callback) {
    if (node === null) return;

    if (!callback) {
      throw new Error("You should provide a callback")
    }

    this.postOrder(node.left, callback)
    this.postOrder(node.right, callback)

    callback("It touches each and every node" + " " + node.data)
  }

  depth(root, x) {
    if (this.find(x)) {

      if (x === root.data) {
        return this.counter;
      }

      if (x < root.data) {
        this.counter++;
        this.depth(root.left, x)
      } else {
        this.counter++;
        this.depth(root.right, x)
      }
      return this.counter
    }
    return "Number not available";
  }

  depthWithOutRoot(value) {
    return this.depth(this.root, value)
  }

  height(x) {
    if (x === null) return -1;

    if (x.left === null && x.right === null) return 0;

    const leftHeight = this.height(x.left)
    const rightHeight = this.height(x.right)

    return Math.max(leftHeight, rightHeight) + 1;
  }

  isBalanced(root) {
    return this.checkHeight(root) !== -1;
  }

  checkHeight(node) {
    if (node === null) return 0

    const leftHeight = this.checkHeight(node.left)

    if (leftHeight === -1) return -1;

    const rightHeight = this.checkHeight(node.right)

    if (rightHeight === -1) return -1;

    if (Math.abs(leftHeight - rightHeight) > 1) return -1;

    return Math.max(leftHeight, rightHeight) + 1;
  }

  getAllElements(node) {
    if (node === null) return;
    this.newELementArray.push(node.data)
    this.getAllElements(node.left)
    this.getAllElements(node.right)
    return this.newELementArray;
  }

  reBalance() {
    const array = divide(this.getAllElements(this.root));
    return this.buildTree(array, 0, array.length - 1)
  }

}

// const arr = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];

// const tree = new Tree(arr)

// try {
//   tree.postOrder(tree.root, (x) => console.log(x))
// } catch (error) {
//   console.log(error)
// }

// const prettyPrint = (node, prefix = '', isLeft = true) => {
//   if (node === null) {
//     return;
//   }
//   if (node.right !== null) {
//     prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
//   }
//   console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
//   if (node.left !== null) {
//     prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
//   }
// };

// console.log("Binary Search Tree:")
// prettyPrint(root);
