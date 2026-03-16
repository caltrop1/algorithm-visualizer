export default function bubbleSort(array) {
    const animations = [];
    const n = array.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            animations.push({ type: "compare", index: [j, j + 1] });
            if (array[j] > array[j + 1]) {
                animations.push({ type: "swap", index: [j, j + 1], values: [array[j + 1], array[j]] });
                const temp = array[j];
                array[j] = array[j + 1];
                array[j + 1] = temp;
            }
            animations.push({ type: "compareEnd", index: [j, j + 1] });
        }
        animations.push({ type: "sorted", index: n - i - 1 });
    }
    if (n > 0) animations.push({ type: "sorted", index: 0 });
    return animations;
}