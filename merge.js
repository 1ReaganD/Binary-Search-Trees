export function divide(a) {
    if (a.length <= 1) {
        return a;
    }

    var mid = Math.floor(a.length / 2);
    var b = [];
    var c = [];
    for (let i = 0; i < mid; i++) {
        b.push(a[i]);
    }
    for (let i = mid; i <= a.length - 1; i++) {
        c.push(a[i]);
    }

    if (b.length === 1 && c.length === 1) {
        if (b[0] < c[0]) {
            return b.concat(c);
        } else {
            return c.concat(b);
        }
    }
    var huj = divide(b)
    var rty = divide(c)
    return merge(rty, huj);

}


function merge(left, right) {
    var leftIndex = 0;
    var rightIndex = 0;
    var cf = [];

    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] < right[rightIndex]) {
            cf.push(left[leftIndex])
            leftIndex++
        } else {
            cf.push(right[rightIndex])
            rightIndex++
        }
    }
    return cf.concat(left.slice(leftIndex)).concat(right.slice(rightIndex))

}

export function removeDuplicates(drfr) {
    for (let i = 0; i <= drfr.length - 1; i++) {
        if (drfr[i] === drfr[i + 1]) {
            drfr.splice(i, 1)
        }
    }
    return drfr;
}
