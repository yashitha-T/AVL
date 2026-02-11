class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
        this.height = 1;
    }
}

let root = null;

function getHeight(node) {
    return node ? node.height : 0;
}

function getBalance(node) {
    return node ? getHeight(node.left) - getHeight(node.right) : 0;
}

function rightRotate(y) {
    let x = y.left;
    let T2 = x.right;

    x.right = y;
    y.left = T2;

    y.height = 1 + Math.max(getHeight(y.left), getHeight(y.right));
    x.height = 1 + Math.max(getHeight(x.left), getHeight(x.right));

    return x;
}

function leftRotate(x) {
    let y = x.right;
    let T2 = y.left;

    y.left = x;
    x.right = T2;

    x.height = 1 + Math.max(getHeight(x.left), getHeight(x.right));
    y.height = 1 + Math.max(getHeight(y.left), getHeight(y.right));

    return y;
}

function insert(node, value) {
    if (!node) return new Node(value);

    if (value < node.value)
        node.left = insert(node.left, value);
    else if (value > node.value)
        node.right = insert(node.right, value);
    else
        return node;

    node.height = 1 + Math.max(getHeight(node.left), getHeight(node.right));

    let balance = getBalance(node);

    // LL
    if (balance > 1 && value < node.left.value)
        return rightRotate(node);

    // RR
    if (balance < -1 && value > node.right.value)
        return leftRotate(node);

    // LR
    if (balance > 1 && value > node.left.value) {
        node.left = leftRotate(node.left);
        return rightRotate(node);
    }

    // RL
    if (balance < -1 && value < node.right.value) {
        node.right = rightRotate(node.right);
        return leftRotate(node);
    }

    return node;
}

function insertValue() {
    const input = document.getElementById("valueInput");
    const value = parseInt(input.value);

    if (!isNaN(value)) {
        root = insert(root, value);
        renderTree();
        input.value = "";
    }
}

function clearTree() {
    root = null;
    document.getElementById("treeContainer").innerHTML = "";
}

function renderTree() {
    const container = document.getElementById("treeContainer");
    container.innerHTML = "";

    if (!root) return;

    const levels = [];
    const queue = [{ node: root, level: 0 }];

    while (queue.length > 0) {
        const { node, level } = queue.shift();

        if (!levels[level]) levels[level] = [];
        levels[level].push(node.value);

        if (node.left) queue.push({ node: node.left, level: level + 1 });
        if (node.right) queue.push({ node: node.right, level: level + 1 });
    }

    levels.forEach(level => {
        const levelDiv = document.createElement("div");
        levelDiv.className = "tree-level";

        level.forEach(value => {
            const nodeDiv = document.createElement("div");
            nodeDiv.className = "node";
            nodeDiv.textContent = value;
            levelDiv.appendChild(nodeDiv);
        });

        container.appendChild(levelDiv);
    });
}
