"use client";

import { useMemo, useRef, useState } from "react";
import { Play, RotateCcw, Shuffle } from "lucide-react";
import AppShell from "@/components/AppShell";

// ==================== PATHFINDING CONFIG ====================
const ROWS = 9;
const COLS = 15;
const START = "4,2";
const END = "4,12";

type PathAlgo = "bfs" | "dfs" | "dijkstra" | "astar";
type SortAlgo = "bubble" | "selection" | "insertion" | "merge" | "quick" | "heap";

const PATH_INFO: Record<PathAlgo, { name: string; complexity: string; shortest: string }> = {
  bfs: { name: "Breadth-First Search", complexity: "O(V + E)", shortest: "Yes (unweighted)" },
  dfs: { name: "Depth-First Search", complexity: "O(V + E)", shortest: "No" },
  dijkstra: { name: "Dijkstra", complexity: "O((V+E) log V)", shortest: "Yes" },
  astar: { name: "A* (Manhattan)", complexity: "O((V+E) log V)", shortest: "Yes (admissible)" },
};

const SORT_INFO: Record<SortAlgo, { name: string; time: string; space: string }> = {
  bubble: { name: "Bubble Sort", time: "O(n²)", space: "O(1)" },
  selection: { name: "Selection Sort", time: "O(n²)", space: "O(1)" },
  insertion: { name: "Insertion Sort", time: "O(n²)", space: "O(1)" },
  merge: { name: "Merge Sort", time: "O(n log n)", space: "O(n)" },
  quick: { name: "Quick Sort", time: "O(n log n)", space: "O(log n)" },
  heap: { name: "Heap Sort", time: "O(n log n)", space: "O(1)" },
};

// ==================== VIBEPUNE DATA ====================
const NEIGHBOURHOODS = [
  { name: "Kothrud", transit: 84, green: 78, air: 74, amenities: 88 },
  { name: "Koregaon Park", transit: 72, green: 92, air: 82, amenities: 94 },
  { name: "Baner", transit: 68, green: 70, air: 76, amenities: 86 },
  { name: "Viman Nagar", transit: 80, green: 64, air: 70, amenities: 90 },
  { name: "Hinjewadi", transit: 62, green: 58, air: 66, amenities: 74 },
];

type SortStep =
  | { type: "compare"; indices: [number, number] }
  | { type: "write"; index: number; value: number }
  | { type: "sorted"; index: number };

function recordSortSteps(algo: SortAlgo, input: number[]): SortStep[] {
  const a = [...input];
  const steps: SortStep[] = [];
  const n = a.length;

  const swap = (i: number, j: number) => {
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
    steps.push({ type: "write", index: i, value: a[i] });
    steps.push({ type: "write", index: j, value: a[j] });
  };

  if (algo === "bubble") {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        steps.push({ type: "compare", indices: [j, j + 1] });
        if (a[j] > a[j + 1]) swap(j, j + 1);
      }
      steps.push({ type: "sorted", index: n - i - 1 });
    }
  } else if (algo === "selection") {
    for (let i = 0; i < n; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        steps.push({ type: "compare", indices: [minIdx, j] });
        if (a[j] < a[minIdx]) minIdx = j;
      }
      if (minIdx !== i) swap(i, minIdx);
      steps.push({ type: "sorted", index: i });
    }
  } else if (algo === "insertion") {
    steps.push({ type: "sorted", index: 0 });
    for (let i = 1; i < n; i++) {
      const key = a[i];
      let j = i - 1;
      while (j >= 0) {
        steps.push({ type: "compare", indices: [j, j + 1] });
        if (a[j] > key) {
          a[j + 1] = a[j];
          steps.push({ type: "write", index: j + 1, value: a[j + 1] });
          j--;
        } else break;
      }
      a[j + 1] = key;
      steps.push({ type: "write", index: j + 1, value: key });
      steps.push({ type: "sorted", index: i });
    }
  } else if (algo === "merge") {
    const mergeSort = (lo: number, hi: number) => {
      if (lo >= hi) return;
      const mid = Math.floor((lo + hi) / 2);
      mergeSort(lo, mid);
      mergeSort(mid + 1, hi);
      const left = a.slice(lo, mid + 1);
      const right = a.slice(mid + 1, hi + 1);
      let i = 0;
      let j = 0;
      let k = lo;
      while (i < left.length && j < right.length) {
        steps.push({ type: "compare", indices: [lo + i, mid + 1 + j] });
        if (left[i] <= right[j]) {
          a[k] = left[i++];
        } else {
          a[k] = right[j++];
        }
        steps.push({ type: "write", index: k, value: a[k] });
        k++;
      }
      while (i < left.length) {
        a[k] = left[i++];
        steps.push({ type: "write", index: k, value: a[k] });
        k++;
      }
      while (j < right.length) {
        a[k] = right[j++];
        steps.push({ type: "write", index: k, value: a[k] });
        k++;
      }
    };
    mergeSort(0, n - 1);
    for (let i = 0; i < n; i++) steps.push({ type: "sorted", index: i });
  } else if (algo === "quick") {
    const partition = (lo: number, hi: number) => {
      const pivot = a[hi];
      let i = lo;
      for (let j = lo; j < hi; j++) {
        steps.push({ type: "compare", indices: [j, hi] });
        if (a[j] < pivot) {
          swap(i, j);
          i++;
        }
      }
      swap(i, hi);
      steps.push({ type: "sorted", index: i });
      return i;
    };
    const quickSort = (lo: number, hi: number) => {
      if (lo > hi) return;
      if (lo === hi) {
        steps.push({ type: "sorted", index: lo });
        return;
      }
      const p = partition(lo, hi);
      quickSort(lo, p - 1);
      quickSort(p + 1, hi);
    };
    quickSort(0, n - 1);
  } else if (algo === "heap") {
    const siftDown = (i: number, size: number) => {
      while (true) {
        let largest = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < size) {
          steps.push({ type: "compare", indices: [l, largest] });
          if (a[l] > a[largest]) largest = l;
        }
        if (r < size) {
          steps.push({ type: "compare", indices: [r, largest] });
          if (a[r] > a[largest]) largest = r;
        }
        if (largest === i) break;
        swap(i, largest);
        i = largest;
      }
    };
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) siftDown(i, n);
    for (let end = n - 1; end > 0; end--) {
      swap(0, end);
      steps.push({ type: "sorted", index: end });
      siftDown(0, end);
    }
    steps.push({ type: "sorted", index: 0 });
  }

  return steps;
}

export default function LabPage() {
  const [vizTab, setVizTab] = useState<"sorting" | "pathfinding">("sorting");
  const cancelRef = useRef(false);

  // ==================== SORTING STATE ====================
  const [sortAlgo, setSortAlgo] = useState<SortAlgo>("quick");
  const [arraySize, setArraySize] = useState(26);
  const [sortSpeed, setSortSpeed] = useState(35);
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: 26 }, () => Math.floor(Math.random() * 85) + 12)
  );
  const [activePair, setActivePair] = useState<[number, number] | null>(null);
  const [sortedSet, setSortedSet] = useState<Set<number>>(new Set());
  const [sortStats, setSortStats] = useState({ comparisons: 0, writes: 0 });
  const [sorting, setSorting] = useState(false);

  const generateArray = (len = arraySize) => {
    cancelRef.current = true;
    setSorting(false);
    setActivePair(null);
    setSortedSet(new Set());
    setSortStats({ comparisons: 0, writes: 0 });
    setBars(Array.from({ length: len }, () => Math.floor(Math.random() * 85) + 12));
  };

  const runSort = async () => {
    if (sorting) return;
    cancelRef.current = false;
    setSorting(true);
    setSortedSet(new Set());
    setSortStats({ comparisons: 0, writes: 0 });

    const steps = recordSortSteps(sortAlgo, bars);
    const working = [...bars];
    const done = new Set<number>();
    let comps = 0;
    let writes = 0;

    for (const s of steps) {
      if (cancelRef.current) break;
      if (s.type === "compare") {
        comps++;
        setActivePair(s.indices);
        setSortStats({ comparisons: comps, writes });
      } else if (s.type === "write") {
        writes++;
        working[s.index] = s.value;
        setBars([...working]);
        setSortStats({ comparisons: comps, writes });
      } else if (s.type === "sorted") {
        done.add(s.index);
        setSortedSet(new Set(done));
      }
      await new Promise((r) => setTimeout(r, sortSpeed));
    }

    setActivePair(null);
    setSorting(false);
  };

  // ==================== PATHFINDING STATE ====================
  const [pathAlgo, setPathAlgo] = useState<PathAlgo>("astar");
  const [walls, setWalls] = useState<Set<string>>(
    () => new Set(["1,7", "2,7", "3,7", "4,7", "5,7", "6,7", "2,10", "3,10"])
  );
  const [visited, setVisited] = useState<Set<string>>(new Set());
  const [path, setPath] = useState<Set<string>>(new Set());
  const [pathRunning, setPathRunning] = useState(false);

  const toggleWall = (key: string) => {
    if (pathRunning || key === START || key === END) return;
    setVisited(new Set());
    setPath(new Set());
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const resetGrid = () => {
    cancelRef.current = true;
    setPathRunning(false);
    setVisited(new Set());
    setPath(new Set());
  };

  const generateMaze = () => {
    resetGrid();
    const next = new Set<string>();
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const k = `${r},${c}`;
        if (k !== START && k !== END && Math.random() < 0.27) next.add(k);
      }
    }
    setWalls(next);
  };

  const runPathfinding = async () => {
    if (pathRunning) return;
    cancelRef.current = false;
    setPathRunning(true);
    setVisited(new Set());
    setPath(new Set());

    const [er, ec] = END.split(",").map(Number);
    const heuristic = (r: number, c: number) =>
      pathAlgo === "astar" ? Math.abs(r - er) + Math.abs(c - ec) : 0;

    const dirs = [
      [0, 1],
      [1, 0],
      [0, -1],
      [-1, 0],
    ];
    const parent = new Map<string, string>();
    const seen = new Set<string>();
    const visitOrder: string[] = [];
    let found = false;

    if (pathAlgo === "bfs" || pathAlgo === "dfs") {
      const frontier: string[] = [START];
      seen.add(START);
      while (frontier.length > 0) {
        const curr = pathAlgo === "bfs" ? frontier.shift()! : frontier.pop()!;
        visitOrder.push(curr);
        if (curr === END) {
          found = true;
          break;
        }
        const [r, c] = curr.split(",").map(Number);
        for (const [dr, dc] of dirs) {
          const nr = r + dr;
          const nc = c + dc;
          const nk = `${nr},${nc}`;
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !walls.has(nk) && !seen.has(nk)) {
            seen.add(nk);
            parent.set(nk, curr);
            frontier.push(nk);
          }
        }
      }
    } else {
      // Dijkstra & A* share weightedSearch
      const gScore = new Map<string, number>([[START, 0]]);
      const pq: { key: string; f: number }[] = [{ key: START, f: 0 }];
      while (pq.length > 0) {
        pq.sort((a, b) => a.f - b.f);
        const { key: curr } = pq.shift()!;
        if (seen.has(curr)) continue;
        seen.add(curr);
        visitOrder.push(curr);
        if (curr === END) {
          found = true;
          break;
        }
        const [r, c] = curr.split(",").map(Number);
        for (const [dr, dc] of dirs) {
          const nr = r + dr;
          const nc = c + dc;
          const nk = `${nr},${nc}`;
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !walls.has(nk) && !seen.has(nk)) {
            const tentative = (gScore.get(curr) ?? Infinity) + 1;
            if (tentative < (gScore.get(nk) ?? Infinity)) {
              gScore.set(nk, tentative);
              parent.set(nk, curr);
              pq.push({ key: nk, f: tentative + heuristic(nr, nc) });
            }
          }
        }
      }
    }

    const animated = new Set<string>();
    for (const node of visitOrder) {
      if (cancelRef.current) break;
      animated.add(node);
      setVisited(new Set(animated));
      await new Promise((r) => setTimeout(r, 16));
    }

    if (found && !cancelRef.current) {
      const shortest = new Set<string>();
      let step: string | undefined = END;
      while (step) {
        shortest.add(step);
        step = parent.get(step);
      }
      setPath(shortest);
    }
    setPathRunning(false);
  };

  // ==================== VIBEPUNE STATE ====================
  const [wTransit, setWTransit] = useState(30);
  const [wGreen, setWGreen] = useState(25);
  const [wAir, setWAir] = useState(20);
  const [wAmenities, setWAmenities] = useState(25);

  const ranked = useMemo(() => {
    const totalW = wTransit + wGreen + wAir + wAmenities || 1;
    return NEIGHBOURHOODS.map((n) => {
      const score =
        (n.transit * wTransit +
          n.green * wGreen +
          n.air * wAir +
          n.amenities * wAmenities) /
        totalW;
      return { ...n, score: Math.round(score * 10) / 10 };
    }).sort((a, b) => b.score - a.score);
  }, [wTransit, wGreen, wAir, wAmenities]);

  return (
    <AppShell>
      {/* Header */}
      <section className="pt-28 pb-14 px-4 sm:px-8 border-b border-[#473335]/15 dark:border-white/10 bg-white dark:bg-[#0e0c0d] line-grid">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-3 font-mono text-xs uppercase text-[#473335]/75 dark:text-[#f5efe6]/75">
            <span className="font-bold text-[#473335] dark:text-[#f5efe6]">[L.04/05]</span>
            <span className="w-6 h-px bg-[#473335]/30 dark:bg-white/30" />
            <span>&gt; INTERACTIVE LAB</span>
            <span className="flex-1 h-px bg-[#473335]/15 dark:bg-white/15" />
          </div>
          <h1 className="font-sans text-4xl sm:text-6xl font-medium tracking-[-0.05em]">
            Interactive{" "}
            <span className="editorial-italic text-[#B0413E]">Playground</span>.
          </h1>
          <p className="text-[#473335]/75 dark:text-[#f5efe6]/75 max-w-[60ch] text-sm sm:text-base">
            All 10 algorithms from my Algorithm-Visualizer repository (6 sorting,
            4 pathfinding) plus the VibePune H3 weight simulator.
          </p>
        </div>
      </section>

      {/* Lab Grid */}
      <section className="bg-[#fafafa] dark:bg-[#141112] py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-2">
          {/* Algorithm Visualizer (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#171415] border border-[#473335]/20 dark:border-white/15 p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#473335]/15 dark:border-white/10 pb-4">
              <div>
                <span className="font-mono text-[11px] text-[#548687] font-bold uppercase">
                  // 001 · Algorithm-Visualizer
                </span>
                <h2 className="font-sans text-2xl font-medium tracking-[-0.03em] mt-0.5">
                  Sorting &amp; Pathfinding Engine
                </h2>
              </div>

              <div className="flex bg-[#fafafa] dark:bg-[#0e0c0d] border border-[#473335]/20 dark:border-white/15 p-0.5 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setVizTab("sorting")}
                  className={`px-3.5 py-1.5 cursor-pointer transition-colors ${
                    vizTab === "sorting"
                      ? "bg-[#473335] text-white font-medium"
                      : "text-[#473335] dark:text-[#f5efe6]"
                  }`}
                >
                  Sorting (6)
                </button>
                <button
                  type="button"
                  onClick={() => setVizTab("pathfinding")}
                  className={`px-3.5 py-1.5 cursor-pointer transition-colors ${
                    vizTab === "pathfinding"
                      ? "bg-[#473335] text-white font-medium"
                      : "text-[#473335] dark:text-[#f5efe6]"
                  }`}
                >
                  Pathfinding (4)
                </button>
              </div>
            </div>

            {vizTab === "sorting" ? (
              <div className="space-y-4">
                {/* 6 Sorting Algorithm Buttons */}
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(SORT_INFO) as SortAlgo[]).map((algo) => (
                    <button
                      key={algo}
                      type="button"
                      disabled={sorting}
                      onClick={() => setSortAlgo(algo)}
                      className={`px-3 py-1.5 rounded-full font-mono text-[11px] border cursor-pointer transition-colors ${
                        sortAlgo === algo
                          ? "bg-[#B0413E] text-white border-[#B0413E] font-medium"
                          : "bg-[#fafafa] text-[#473335] border-[#473335]/15 hover:border-[#473335]/40"
                      }`}
                    >
                      {SORT_INFO[algo].name}
                    </button>
                  ))}
                </div>

                {/* Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2">
                      <span>Size: {arraySize}</span>
                      <input
                        type="range"
                        min={10}
                        max={45}
                        disabled={sorting}
                        value={arraySize}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setArraySize(v);
                          generateArray(v);
                        }}
                        className="w-20 accent-[#548687]"
                      />
                    </label>
                    <label className="flex items-center gap-2">
                      <span>Delay: {sortSpeed}ms</span>
                      <input
                        type="range"
                        min={8}
                        max={90}
                        value={sortSpeed}
                        onChange={(e) => setSortSpeed(Number(e.target.value))}
                        className="w-20 accent-[#B0413E]"
                      />
                    </label>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={runSort}
                      disabled={sorting}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#B0413E] text-white font-medium hover:bg-[#473335] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <Play className="w-3 h-3" /> Sort
                    </button>
                    <button
                      type="button"
                      onClick={() => generateArray(arraySize)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#fafafa] border border-[#473335]/15 hover:border-[#473335]/45 cursor-pointer"
                    >
                      <Shuffle className="w-3 h-3" /> New
                    </button>
                  </div>
                </div>

                {/* Bars */}
                <div className="h-52 flex items-end gap-1 bg-[#fafafa] border border-[#473335]/15 rounded-lg p-3">
                  {bars.map((val, idx) => {
                    const isActive =
                      activePair && (activePair[0] === idx || activePair[1] === idx);
                    const isDone = sortedSet.has(idx);
                    const bg = isActive
                      ? "bg-[#B0413E]"
                      : isDone
                      ? "bg-[#548687]"
                      : "bg-[#473335]";
                    return (
                      <div
                        key={idx}
                        style={{ height: `${val}%` }}
                        className={`flex-1 rounded-t-sm transition-all duration-75 ${bg}`}
                      />
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#473335]/75">
                  <span>
                    Time: <b>{SORT_INFO[sortAlgo].time}</b> · Space:{" "}
                    <b>{SORT_INFO[sortAlgo].space}</b>
                  </span>
                  <span>
                    Comparisons: <b>{sortStats.comparisons}</b> · Writes:{" "}
                    <b>{sortStats.writes}</b>
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* 4 Pathfinding Algorithm Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {(Object.keys(PATH_INFO) as PathAlgo[]).map((algo) => (
                      <button
                        key={algo}
                        type="button"
                        disabled={pathRunning}
                        onClick={() => setPathAlgo(algo)}
                        className={`px-3 py-1.5 rounded-full font-mono text-[11px] border cursor-pointer transition-colors ${
                          pathAlgo === algo
                            ? "bg-[#B0413E] text-white border-[#B0413E] font-medium"
                            : "bg-[#fafafa] text-[#473335] border-[#473335]/15 hover:border-[#473335]/40"
                        }`}
                      >
                        {PATH_INFO[algo].name}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={runPathfinding}
                      disabled={pathRunning}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#B0413E] text-white font-mono text-xs font-medium hover:bg-[#473335] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <Play className="w-3 h-3" /> Run
                    </button>
                    <button
                      type="button"
                      onClick={generateMaze}
                      title="Random Obstacles"
                      className="px-3 py-1.5 rounded-full bg-[#fafafa] border border-[#473335]/15 font-mono text-[11px] hover:border-[#473335]/50 cursor-pointer"
                    >
                      Maze
                    </button>
                    <button
                      type="button"
                      onClick={resetGrid}
                      title="Reset"
                      className="p-1.5 rounded-full bg-[#fafafa] border border-[#473335]/15 hover:border-[#473335]/50 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-15 gap-1 bg-[#fafafa] p-3 rounded-lg border border-[#473335]/15">
                  {Array.from({ length: ROWS }).map((_, r) =>
                    Array.from({ length: COLS }).map((__, c) => {
                      const key = `${r},${c}`;
                      const isStart = key === START;
                      const isEnd = key === END;
                      const isWall = walls.has(key);
                      const isPath = path.has(key);
                      const isVisited = visited.has(key);

                      let bg = "bg-white";
                      if (isStart) bg = "bg-[#548687] text-white";
                      else if (isEnd) bg = "bg-[#B0413E] text-white";
                      else if (isWall) bg = "bg-[#473335]";
                      else if (isPath) bg = "bg-[#FCAA67]";
                      else if (isVisited) bg = "bg-[#548687]/25";

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => toggleWall(key)}
                          className={`aspect-square rounded-sm border border-[#473335]/15 font-mono text-[9px] font-bold flex items-center justify-center transition-colors cursor-pointer ${bg}`}
                        >
                          {isStart ? "S" : isEnd ? "E" : ""}
                        </button>
                      );
                    })
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#473335]/75">
                  <span>
                    Complexity: <b>{PATH_INFO[pathAlgo].complexity}</b> · Shortest
                    path: <b>{PATH_INFO[pathAlgo].shortest}</b>
                  </span>
                  <span>Click cells to toggle walls</span>
                </div>
              </div>
            )}
          </div>

          {/* Experiment 02: VibePune (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-[#171415] border border-[#473335]/20 dark:border-white/15 p-6 sm:p-8 space-y-6 dot-grid">
            <div className="flex items-center justify-between border-b border-[#473335]/15 dark:border-white/10 pb-4">
              <div>
                <span className="font-mono text-[11px] text-[#B0413E] font-bold uppercase">
                  // 002 · VibePune
                </span>
                <h2 className="font-sans text-2xl font-medium tracking-[-0.03em] mt-0.5">
                  H3 Hex-Grid Weight Simulator
                </h2>
              </div>
              <span className="px-2.5 py-1 bg-[#473335] text-white font-mono text-[10px]">
                LIVE
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 font-mono text-xs">
              <label className="space-y-1.5">
                <span className="flex justify-between">
                  <span>GTFS Transit</span>
                  <b>{wTransit}</b>
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={wTransit}
                  onChange={(e) => setWTransit(Number(e.target.value))}
                  className="w-full accent-[#B0413E]"
                />
              </label>

              <label className="space-y-1.5">
                <span className="flex justify-between">
                  <span>CV Green Cover</span>
                  <b>{wGreen}</b>
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={wGreen}
                  onChange={(e) => setWGreen(Number(e.target.value))}
                  className="w-full accent-[#548687]"
                />
              </label>

              <label className="space-y-1.5">
                <span className="flex justify-between">
                  <span>WAQI Air Quality</span>
                  <b>{wAir}</b>
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={wAir}
                  onChange={(e) => setWAir(Number(e.target.value))}
                  className="w-full accent-[#548687]"
                />
              </label>

              <label className="space-y-1.5">
                <span className="flex justify-between">
                  <span>OSM Amenities</span>
                  <b>{wAmenities}</b>
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={wAmenities}
                  onChange={(e) => setWAmenities(Number(e.target.value))}
                  className="w-full accent-[#B0413E]"
                />
              </label>
            </div>

            <div className="space-y-2.5 pt-2">
              {ranked.map((item, idx) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between px-4 py-2.5 rounded-lg border border-[#473335]/15 dark:border-white/15 bg-[#fafafa] dark:bg-[#0e0c0d]"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#B0413E]">
                      #0{idx + 1}
                    </span>
                    <span className="font-sans font-bold text-sm">
                      {item.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-20 h-2 rounded-full bg-[#473335]/10 overflow-hidden hidden sm:block">
                      <div
                        className="h-full bg-[#548687]"
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs font-bold">
                      {item.score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
