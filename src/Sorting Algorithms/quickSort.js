export default function quickSort(array) {
    const animations = [];
    quickSortHelper(array, 0, array.length - 1, animations);
    return animations;
}

function quickSortHelper(array, low, high, animations) {
    if (low < high) {
        const pivotIndex = partition(array, low, high, animations);
        quickSortHelper(array, low, pivotIndex - 1, animations);
        quickSortHelper(array, pivotIndex + 1, high, animations);
    }
}

function partition(array, low, high, animations) {
    const pivot = array[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
        animations.push({ type: "compare", index: [j, high] });
        if (array[j] <= pivot) {
            i++;
            if (i !== j) {
                animations.push({ type: "swap", index: [i, j], values: [array[j], array[i]] });
                [array[i], array[j]] = [array[j], array[i]];
            }
        }
        animations.push({ type: "compareEnd", index: [j, high] });
    }

    const finalPivotIndex = i + 1;
    if (finalPivotIndex !== high) {
        animations.push({ type: "swap", index: [finalPivotIndex, high], values: [array[high], array[finalPivotIndex]] });
        [array[finalPivotIndex], array[high]] = [array[high], array[finalPivotIndex]];
    }
    animations.push({ type: "sorted", index: finalPivotIndex });
    return finalPivotIndex;
}
