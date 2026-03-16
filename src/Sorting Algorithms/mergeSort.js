export default function mergeSort(arr) {
    const animations = []
    // Allocate auxiliary array once
    const aux = arr.slice();

    sort(arr, aux, 0, arr.length - 1, animations);
    return animations;
}

function sort(arr, aux, left, right, animations) {
    if (left >= right) return;

    const mid = left + ((right - left) >> 1);

    sort(arr, aux, left, mid, animations);
    sort(arr, aux, mid + 1, right, animations);

    // Optimization: sject made by using Reactkip merge if already sorted
    if (arr[mid] <= arr[mid + 1]) return;

    merge(arr, aux, left, mid, right, animations);
}

function merge(arr, aux, left, mid, right, animations) {
    // Copy only the needed range
    for (let i = left; i <= right; i++) {
        aux[i] = arr[i];
    }

    let i = left;
    let j = mid + 1;
    let k = left;

    while (i <= mid && j <= right) {
        animations.push({type: "compare", index:[i,j]});
        if (aux[i] <= aux[j]) {
            animations.push({type: "overwrite", index: k, value: aux[i]});
            arr[k++] = aux[i++];
        } else {
            animations.push({type: "overwrite", index: k, value: aux[j]});
            arr[k++] = aux[j++];
        }
    }

    // Copy remaining left half (right half already in place)
    while (i <= mid) {
        animations.push({type: "overwrite", index: k, value: aux[i]});
        arr[k++] = aux[i++];
    }
}
