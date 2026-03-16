import React, { useState } from "react";
import "./SortingVisualizer.css";
import mergeSort from "../Sorting Algorithms/mergeSort.js";
import bubbleSort from "../Sorting Algorithms/bubbleSort.js";
import quickSort from "../Sorting Algorithms/quickSort.js";
import heapSort from "../Sorting Algorithms/heapSort.js";
const upper_bound = 400;
const DEFAULT_SPEED = 20; // speed in milliseconds
const DEFAULT_BARS = 150;
const COMPARE_COLOR = "#e74c3c";
const SWAP_COLOR = "#f39c12";
const UPDATE_COLOR = "#3498db";
const SORTED_COLOR = "#8e44ad";
export default class SortingVisualizer extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      array: [],
      numberOfBars: DEFAULT_BARS,
      speed: DEFAULT_SPEED,
    };
  }

  componentDidMount() {
    this.resetArray();
  }

  resetArray(barCount = this.state.numberOfBars) {
    const minBars = 50;
    const maxBars = 400;
    const boundedBars = Math.min(Math.max(barCount, minBars), maxBars);
    const minBarWidth = 8;
    const maxBarWidth = 100;
    const normalized = (boundedBars - minBars) / (maxBars - minBars);
    const barWidth = maxBarWidth - normalized * (maxBarWidth - minBarWidth);

    document.documentElement.style.setProperty("--bar-width", `${barWidth}vw`);

    const array = [];
    for (let i = 0; i < boundedBars; i++) {
      array.push(randomIntFromInterval(5, upper_bound));
    }

    this.setState({ array, numberOfBars: boundedBars });
  }

  runSortAnimations(animations) {
    const arrayBars = document.getElementsByClassName("array-bar");
    for (let i = 0; i < animations.length; i++) {
      setTimeout(() => {
        const action = animations[i];
        if (!action) return;

        if (action.type === "compare") {
          const [barOneIdx, barTwoIdx] = action.index;
          arrayBars[barOneIdx].style.backgroundColor = COMPARE_COLOR;
          arrayBars[barTwoIdx].style.backgroundColor = COMPARE_COLOR;
          return;
        }

        if (action.type === "compareEnd") {
          const [barOneIdx, barTwoIdx] = action.index;
          arrayBars[barOneIdx].style.backgroundColor = "";
          arrayBars[barTwoIdx].style.backgroundColor = "";
          return;
        }

        if (action.type === "swap") {
          const [barOneIdx, barTwoIdx] = action.index;
          const [newValOne, newValTwo] = action.values;
          const barOneStyle = arrayBars[barOneIdx].style;
          const barTwoStyle = arrayBars[barTwoIdx].style;
          barOneStyle.height = `${(newValOne / upper_bound) * 75}vh`;
          barTwoStyle.height = `${(newValTwo / upper_bound) * 75}vh`;
          barOneStyle.backgroundColor = SWAP_COLOR;
          barTwoStyle.backgroundColor = SWAP_COLOR;
          this.setState((prev) => {
            const newArray = [...prev.array];
            newArray[barOneIdx] = newValOne;
            newArray[barTwoIdx] = newValTwo;
            return { array: newArray };
          });
          setTimeout(() => {
            barOneStyle.backgroundColor = "";
            barTwoStyle.backgroundColor = "";
          }, this.state.speed);
          return;
        }

        if (action.type === "overwrite") {
          const { index, value } = action;
          const barStyle = arrayBars[index].style;
          barStyle.height = `${(value / upper_bound) * 75}vh`;
          barStyle.backgroundColor = UPDATE_COLOR;
          this.setState((prev) => {
            const newArray = [...prev.array];
            newArray[index] = value;
            return { array: newArray };
          });
          setTimeout(() => {
            barStyle.backgroundColor = "";
          }, this.state.speed);
          return;
        }

        if (action.type === "sorted") {
          arrayBars[action.index].style.backgroundColor = SORTED_COLOR;
        }
      }, i * this.state.speed);
    }
  }

  bubbleSort() {
    const animations = bubbleSort(this.state.array.slice());
    this.runSortAnimations(animations);
  }
  heapSort() {
    const animations = heapSort(this.state.array.slice());
    this.runSortAnimations(animations);
  }

  quickSort() {
    const animations = quickSort(this.state.array.slice());
    this.runSortAnimations(animations);
  }

  mergeSort() {
    const animations = mergeSort(this.state.array.slice());
    this.runSortAnimations(animations);
  }

  render() {
    const { array, numberOfBars, speed } = this.state;
    return (
      <>
        <div className="top-controls">
          <div className="slider-group">
            <label htmlFor="bars-slider">Bars: {numberOfBars}</label>
            <input
              id="bars-slider"
              type="range"
              min={50}
              max={400}
              value={numberOfBars}
              onChange={(e) => {
                const bars = Number(e.target.value);
                this.resetArray(bars);
              }}
            />
          </div>
          <div className="slider-group">
            <label htmlFor="speed-slider">Speed: {speed}ms</label>
            <input
              id="speed-slider"
              type="range"
              min={5}
              max={500}
              step={5}
              value={speed}
              onChange={(e) => this.setState({ speed: Number(e.target.value) })}
            />
          </div>
        </div>
        <div className="array-container">
          {array.map((value, idx) => (
            <div
              className="array-bar"
              key={idx}
              style={{ height: `${(value / upper_bound) * 75}vh` }}
            />
          ))}
        </div>
        <div className="buttons">
          <button onClick={() => this.resetArray(numberOfBars)}>Generate New Array</button>
          <button onClick={() => this.bubbleSort()}>Bubble Sort</button>
          <button onClick={() => this.heapSort()}>Heap Sort</button>
          <button onClick={() => this.quickSort()}>Quick Sort</button>
          <button onClick={() => this.mergeSort()}>Merge Sort</button>
        </div>
      </>
    );
  }
}

function randomIntFromInterval(min, max) {
  // this will give u a random number between min and max
  return Math.floor(Math.random() * (max - min) + min);
}

function testAlgorithm(fnToTest) {
  let arrays = [];

  arrays.push([]);
  arrays.push([1]);
  arrays.push([1, 1]);
  arrays.push([1, 2]);
  arrays.push([2, 1]);
  arrays.push([2, 2, 2, 2, 2]);
  arrays.push([5, 4, 3, 2, 1]);

  const sorted = [];
  for (let i = 0; i < 50; i++) sorted.push(i);
  arrays.push(sorted);

  for (let i = 0; i < 100; i++) {
    const array = [];
    const length = randomIntFromInterval(1, 100);
    for (let j = 0; j < length; j++) {
      array.push(randomIntFromInterval(0, upper_bound));
    }
    arrays.push(array);
  }

  for (let i = 0; i < arrays.length; i++) {
    const expected = arrays[i].slice().sort((a, b) => a - b);
    const input = arrays[i].slice();

    fnToTest(input);

    for (let j = 0; j < expected.length; j++) {
      if (input[j] !== expected[j]) return false;
    }
  }

  return true;
}
