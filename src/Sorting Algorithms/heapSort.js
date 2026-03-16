export default function heapSort(array) {
    const animations = [];
    const n = array.length;

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(array, n, i, animations);
    }

    for (let i = n - 1; i > 0; i--) {
        animations.push({ type: "swap", index: [0, i], values: [array[i], array[0]] });
        [array[0], array[i]] = [array[i], array[0]];
        animations.push({ type: "sorted", index: i });
        heapify(array, i, 0, animations);
    }
    if (n > 0) {
        animations.push({ type: "sorted", index: 0 });
    }

    return animations;
}

function heapify(array, heapSize, rootIndex, animations) {
    let largest = rootIndex;
    const left = 2 * rootIndex + 1;
    const right = 2 * rootIndex + 2;

    if (left < heapSize) {
        animations.push({ type: "compare", index: [left, largest] });
        if (array[left] > array[largest]) {
            largest = left;
        }
        animations.push({ type: "compareEnd", index: [left, largest] });
    }

    if (right < heapSize) {
        animations.push({ type: "compare", index: [right, largest] });
        if (array[right] > array[largest]) {
            largest = right;
        }
        animations.push({ type: "compareEnd", index: [right, largest] });
    }

    if (largest !== rootIndex) {
        animations.push({ type: "swap", index: [rootIndex, largest], values: [array[largest], array[rootIndex]] });
        [array[rootIndex], array[largest]] = [array[largest], array[rootIndex]];
        heapify(array, heapSize, largest, animations);
    }
}
