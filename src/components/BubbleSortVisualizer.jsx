import { useState } from "react";

const BAR_COUNT = 40;
const BAR_MIN = 10;
const BAR_MAX = 100;

function randomArray() {
  return Array.from({ length: BAR_COUNT }, () =>
    Math.floor(Math.random() * (BAR_MAX - BAR_MIN + 1)) + BAR_MIN
  );
}

export default function BubbleSortVisualizer() {
  const [arr, setArr] = useState(randomArray());
  const [active, setActive] = useState([]);
  const [sortedIdx, setSortedIdx] = useState([]);
  const [sorting, setSorting] = useState(false);

  const reset = () => {
    setArr(randomArray());
    setActive([]);
    setSortedIdx([]);
    setSorting(false);
  };

  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  const bubbleSort = async () => {
    setSorting(true);
    let a = [...arr];
    let sorted = [];
    for (let i = 0; i < a.length - 1; i++) {
      for (let j = 0; j < a.length - i - 1; j++) {
        setActive([j, j + 1]);
        await sleep(50);
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          setArr([...a]);
          await sleep(50);
        }
      }
      sorted.unshift(a.length - 1 - i);
      setSortedIdx([...sorted]);
    }
    setSortedIdx(a.map((_, idx) => idx));
    setActive([]);
    setSorting(false);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex items-end gap-1 h-[400px] w-full max-w-3xl bg-[#121934] rounded-lg p-4">

        {arr.map((val, idx) => (
          <div
            key={idx}
            className={`flex-1 rounded-t ${active.includes(idx)
              ? "bg-red-500"
              : sortedIdx.includes(idx)
              ? "bg-green-500"
              : "bg-white"
            }`}
            style={{ height: `${val}px` }}
          />
        ))}

      </div>



      
      <div className="mt-6 flex gap-4">
        <button
          className="px-6 py-2 bg-cyan-400 text-[#0b1020] font-bold rounded disabled:opacity-60"
          onClick={bubbleSort}
          disabled={sorting}
        >
          Start Bubble Sort
        </button>
        <button
          className="px-6 py-2 bg-gray-300 text-[#0b1020] font-bold rounded"
          onClick={reset}
          disabled={sorting}
        >
          Reset
        </button>
      </div>


    </div>
  );
}
