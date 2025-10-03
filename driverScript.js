import { Tree } from "./trees.js"

var array = [];

function createNodes() {
    for (let i = 0; i < 100; i++) {
        var nodeNumber = Math.floor((Math.random() * 100) + 1);
        array.push(nodeNumber)
    }
    return array;
}

const tree = new Tree(createNodes())


tree.insert(tree.root, 112)
tree.insert(tree.root, 12324)
tree.insert(tree.root, 123)
tree.insert(tree.root, 124)
tree.insert(tree.root, 1345)
tree.insert(tree.root, 134)

// console.log(tree.reBalance())

tree.root = tree.reBalance()

console.log(tree.isBalanced(tree.root))

// tree.postOrder(tree.root, (x) => console.log(x))
