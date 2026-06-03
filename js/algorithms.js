/* ==========================================================================
   SortCraft — Algorithm Trace Recorder, Complexity Database & Templates
   ========================================================================== */

const Algorithms = {
    // 1. Comprehensive Metadata & Multi-Language Code Snippets for all 17 Algorithms
    metadata: {
        bubble: {
            name: "Bubble Sort",
            best: "O(n)",
            avg: "O(n²)",
            worst: "O(n²)",
            space: "O(1)",
            stable: "Yes",
            working: "Compares adjacent elements and swaps them if they are in the wrong order. Repeats this pass until the array is fully sorted.",
            uses: "Mainly educational. Effective on nearly-sorted lists (takes only O(n) comparisons) but generally slow on large datasets.",
            js: `function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (compare(j, j + 1)) {
        swap(j, j + 1);
      }
    }
  }
}`,
            python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]`,
            cpp: `void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}`,
            java: `public static void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}`
        },
        selection: {
            name: "Selection Sort",
            best: "O(n²)",
            avg: "O(n²)",
            worst: "O(n²)",
            space: "O(1)",
            stable: "No",
            working: "Finds the smallest item in the unsorted section and swaps it with the first unsorted item. Moves boundaries one step right.",
            uses: "Optimal when memory write operations (swaps) are highly expensive, since it performs a maximum of O(n) swaps.",
            js: `function selectionSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (compare(minIdx, j)) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      swap(i, minIdx);
    }
  }
}`,
            python: `def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]`,
            cpp: `void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        swap(arr[i], arr[minIdx]);
    }
}`,
            java: `public static void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        int temp = arr[i];
        arr[i] = arr[minIdx];
        arr[minIdx] = temp;
    }
}`
        },
        insertion: {
            name: "Insertion Sort",
            best: "O(n)",
            avg: "O(n²)",
            worst: "O(n²)",
            space: "O(1)",
            stable: "Yes",
            working: "Iterates through elements, shifting larger elements to the right to insert each key into its correct relative position.",
            uses: "Highly efficient for very small lists or arrays that are already mostly sorted. Frequently used as a sub-routine in hybrid algorithms.",
            js: `function insertionSort(arr) {
  let n = size();
  for (let i = 1; i < n; i++) {
    let key = get(i);
    let j = i - 1;
    while (j >= 0 && get(j) > key) {
      set(j + 1, get(j));
      j = j - 1;
    }
    set(j + 1, key);
  }
}`,
            python: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key`,
            cpp: `void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
            java: `public static void insertionSort(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`
        },
        merge: {
            name: "Merge Sort",
            best: "O(n log n)",
            avg: "O(n log n)",
            worst: "O(n log n)",
            space: "O(n)",
            stable: "Yes",
            working: "Divide-and-conquer approach. Recursively splits arrays in half, sorts the individual halves, and merges the sorted sub-arrays.",
            uses: "Guarantees a stable sort. Excellent for linked lists or sorting massive external files that cannot fit inside RAM.",
            js: `function mergeSort(arr, l, r) {
  if (l >= r) return;
  let m = l + Math.floor((r - l) / 2);
  mergeSort(arr, l, m);
  mergeSort(arr, m + 1, r);
  merge(arr, l, m, r);
}`,
            python: `def merge_sort(arr):
    if len(arr) > 1:
        mid = len(arr) // 2
        L = arr[:mid]
        R = arr[mid:]
        merge_sort(L)
        merge_sort(R)
        # Merge sublists L and R here...`,
            cpp: `void merge(int arr[], int l, int m, int r);
void mergeSort(int arr[], int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(arr, l, m);
    mergeSort(arr, m + 1, r);
    merge(arr, l, m, r);
}`,
            java: `public static void mergeSort(int[] arr, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(arr, l, m);
    mergeSort(arr, m + 1, r);
    merge(arr, l, m, r);
}`
        },
        quick: {
            name: "Quick Sort",
            best: "O(n log n)",
            avg: "O(n log n)",
            worst: "O(n²)",
            space: "O(log n)",
            stable: "No",
            working: "Picks a pivot, partitions other elements into smaller/larger groups around pivot, and recursively sorts sub-sections.",
            uses: "The fastest general-purpose sort in practice. Powers standard sort methods in Google V8 Chrome Engine and system APIs.",
            js: `function quickSort(arr, low, high) {
  if (low < high) {
    let pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}`,
            python: `def quick_sort(arr, low, high):
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)`,
            cpp: `void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
            java: `public static void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`
        },
        heap: {
            name: "Heap Sort",
            best: "O(n log n)",
            avg: "O(n log n)",
            worst: "O(n log n)",
            space: "O(1)",
            stable: "No",
            working: "Builds a binary max-heap from input data, extracts the maximum element, swaps it with last element, and heaps down.",
            uses: "Guarantees O(n log n) bounds without using extra space. Frequently used in embedded systems or kernels.",
            js: `function heapSort(arr) {
  let n = size();
  for (let i = Math.floor(n/2) - 1; i >= 0; i--) heapify(n, i);
  for (let i = n - 1; i > 0; i--) {
    swap(0, i);
    heapify(i, 0);
  }
}`,
            python: `def heapify(arr, n, i):
    # build max heap structures...
def heap_sort(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1): heapify(arr, n, i)
    for i in range(n - 1, 0, -1):
        arr[i], arr[0] = arr[0], arr[i]
        heapify(arr, i, 0)`,
            cpp: `void heapify(int arr[], int n, int i);
void heapSort(int arr[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
    for (int i = n - 1; i > 0; i--) {
        swap(arr[0], arr[i]);
        heapify(arr, i, 0);
    }
}`,
            java: `public static void heapSort(int[] arr) {
    int n = arr.length;
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
    for (int i = n - 1; i > 0; i--) {
        int temp = arr[0]; arr[0] = arr[i]; arr[i] = temp;
        heapify(arr, i, 0);
    }
}`
        },
        counting: {
            name: "Counting Sort",
            best: "O(n + k)",
            avg: "O(n + k)",
            worst: "O(n + k)",
            space: "O(n + k)",
            stable: "Yes",
            working: "Non-comparison sorting. Finds the range of keys dynamically, counts the frequency of each key, and places them in sorted order.",
            uses: "Extremely fast when keys range fits within array sizes. Often used as a subroutine in Radix Sort.",
            js: `function countingSort(arr) {
  let n = size();
  let minVal = 1000000, maxVal = -1000000;
  for (let i = 0; i < n; i++) {
    let val = typeof get(i) === 'string' ? get(i).charCodeAt(0) : get(i);
    if (val < minVal) minVal = val;
    if (val > maxVal) maxVal = val;
  }
  let range = maxVal - minVal + 1;
  let count = Array(range).fill(0);
  for (let i = 0; i < n; i++) {
    let val = typeof get(i) === 'string' ? get(i).charCodeAt(0) : get(i);
    count[val - minVal]++;
  }
  let idx = 0;
  for (let i = 0; i < range; i++) {
    while (count[i]-- > 0) {
      let orig = typeof get(0) === 'string' ? String.fromCharCode(i + minVal) : (i + minVal);
      set(idx++, orig);
    }
  }
}`,
            python: `def counting_sort(arr):
    if not arr: return
    min_val, max_val = min(arr), max(arr)
    count = [0] * (max_val - min_val + 1)
    for num in arr:
        count[num - min_val] += 1
    idx = 0
    for val, freq in enumerate(count):
        for _ in range(freq):
            arr[idx] = val + min_val
            idx += 1`,
            cpp: `void countingSort(int arr[], int n) {
    int minVal = arr[0], maxVal = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < minVal) minVal = arr[i];
        if (arr[i] > maxVal) maxVal = arr[i];
    }
    int range = maxVal - minVal + 1;
    vector<int> count(range, 0);
    for (int i = 0; i < n; i++) count[arr[i] - minVal]++;
    int idx = 0;
    for (int i = 0; i < range; i++) {
        while (count[i]-- > 0) arr[idx++] = i + minVal;
    }
}`,
            java: `public static void countingSort(int[] arr) {
    int minVal = arr[0], maxVal = arr[0];
    for (int i = 1; i < arr.length; i++) {
        if (arr[i] < minVal) minVal = arr[i];
        if (arr[i] > maxVal) maxVal = arr[i];
    }
    int range = maxVal - minVal + 1;
    int[] count = new int[range];
    for (int val : arr) count[val - minVal]++;
    int idx = 0;
    for (int i = 0; i < range; i++) {
        while (count[i]-- > 0) arr[idx++] = i + minVal;
    }
}`
        },
        radix: {
            name: "Radix Sort",
            best: "O(n · d)",
            avg: "O(n · d)",
            worst: "O(n · d)",
            space: "O(n + k)",
            stable: "Yes",
            working: "Non-comparison sort. Groups keys by digits starting from LSD to MSD, executing counting sort at each digit position.",
            uses: "Very fast for sorting integer sequences or structures where digits lengths are relatively fixed.",
            js: `function radixSort(arr) {
  let maxVal = Math.max(...arr);
  for (let exp = 1; Math.floor(maxVal/exp) > 0; exp *= 10) {
    countingSortByDigit(arr, exp);
  }
}`,
            python: `def radix_sort(arr):
    max_val = max(arr)
    exp = 1
    while max_val // exp > 0:
        counting_sort_by_digit(arr, exp)
        exp *= 10`,
            cpp: `void radixSort(int arr[], int n) {
    int maxVal = getMax(arr, n);
    for (int exp = 1; maxVal / exp > 0; exp *= 10) {
        countingSortByDigit(arr, n, exp);
    }
}`,
            java: `public static void radixSort(int[] arr) {
    int maxVal = getMax(arr);
    for (int exp = 1; maxVal / exp > 0; exp *= 10) {
        countingSortByDigit(arr, exp);
    }
}`
        },
        bucket: {
            name: "Bucket Sort",
            best: "O(n + k)",
            avg: "O(n + k)",
            worst: "O(n²)",
            space: "O(n)",
            stable: "Yes",
            working: "Distributes elements into distinct buckets based on values ranges, sorts buckets independently, and compiles back.",
            uses: "Excellent for uniformly distributed floating numbers or keys mapped over specific value partitions.",
            js: `function bucketSort(arr) {
  let buckets = Array.from({ length: 5 }, () => []);
  for (let i = 0; i < size(); i++) buckets[getBucketIdx(get(i))].push(get(i));
  // Sort individual buckets and write back...
}`,
            python: `def bucket_sort(arr):
    buckets = [[] for _ in range(5)]
    for val in arr: buckets[get_idx(val)].append(val)
    for b in buckets: b.sort()
    # join buckets back into arr...`,
            cpp: `void bucketSort(float arr[], int n) {
    vector<float> b[10];
    for (int i = 0; i < n; i++) b[int(10 * arr[i])].push_back(arr[i]);
    for (int i = 0; i < 10; i++) sort(b[i].begin(), b[i].end());
    // write back to arr...
}`,
            java: `public static void bucketSort(float[] arr) {
    ArrayList<Float>[] buckets = new ArrayList[10];
    for (int i = 0; i < 10; i++) buckets[i] = new ArrayList<>();
    for (float val : arr) buckets[(int)(10 * val)].add(val);
    for (List<Float> b : buckets) Collections.sort(b);
    // compile elements back...
}`
        },
        timsort: {
            name: "Timsort",
            best: "O(n)",
            avg: "O(n log n)",
            worst: "O(n log n)",
            space: "O(n)",
            stable: "Yes",
            working: "Hybrid algorithm. Splits inputs into small subsegments (Runs), sorts runs with insertion sort, and combines runs using merge sort.",
            uses: "Highly optimized for real-world data patterns. Serves as default sort engine in Python, Java (JDK), and Rust.",
            js: `function timSort(arr) {
  let RUN = 8;
  for (let i = 0; i < n; i += RUN) insertionSortRun(arr, i, min(i+RUN-1, n-1));
  for (let sz = RUN; sz < n; sz = 2*sz) {
    for (let l = 0; l < n; l += 2*sz) mergeRuns(arr, l, l+sz-1, min(l+2*sz-1, n-1));
  }
}`,
            python: `def tim_sort(arr):
    # Implements run partitioning, insertion sorts per run, 
    # and binary merge loops. Highly stable O(n log n) engine.`,
            cpp: `void timSort(int arr[], int n) {
    // Splits array into RUN blocks (size 32/64)
    // Sorts runs with insertionSort then merges adjacent runs.
}`,
            java: `public static void timSort(int[] arr) {
    // Standard sorting implementation utilized inside 
    // Java Collections framework (Arrays.sort).
}`
        },
        shell: {
            name: "Shell Sort",
            best: "O(n log n)",
            avg: "O(n^{1.5})",
            worst: "O(n²)",
            space: "O(1)",
            stable: "No",
            working: "A generalized insertion sort. Compares elements separated by a gap sequence that shrinks gradually down to 1.",
            uses: "Highly effective for medium datasets. Avoids typical shifting delays of standard insertion sorts.",
            js: `function shellSort(arr) {
  let n = size();
  for (let gap = Math.floor(n/2); gap > 0; gap = Math.floor(gap/2)) {
    for (let i = gap; i < n; i++) {
      let temp = get(i), j = i;
      while (j >= gap && get(j - gap) > temp) {
        set(j, get(j - gap));
        j -= gap;
      }
      set(j, temp);
    }
  }
}`,
            python: `def shell_sort(arr):
    n = len(arr)
    gap = n // 2
    while gap > 0:
        for i in range(gap, n):
            temp = arr[i]; j = i
            while j >= gap and arr[j - gap] > temp:
                arr[j] = arr[j - gap]; j -= gap
            arr[j] = temp
        gap //= 2`,
            cpp: `void shellSort(int arr[], int n) {
    for (int gap = n/2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; i++) {
            int temp = arr[i], j = i;
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap]; j -= gap;
            }
            arr[j] = temp;
        }
    }
}`,
            java: `public static void shellSort(int[] arr) {
    int n = arr.length;
    for (int gap = n/2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; i++) {
            int temp = arr[i], j = i;
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap]; j -= gap;
            }
            arr[j] = temp;
        }
    }
}`
        },
        comb: {
            name: "Comb Sort",
            best: "O(n log n)",
            avg: "O(n log n)",
            worst: "O(n²)",
            space: "O(1)",
            stable: "No",
            working: "Improves bubble sort by swapping items across a shrinking gap rather than adjacent items, avoiding slow 'turtles'.",
            uses: "Highly effective replacement for bubble sort, offering O(n log n) average speed with zero memory costs.",
            js: `function combSort(arr) {
  let n = size(), gap = n, shrink = 1.3, sorted = false;
  while (!sorted) {
    gap = Math.floor(gap / shrink);
    if (gap <= 1) { gap = 1; sorted = true; }
    for (let i = 0; i + gap < n; i++) {
      if (compare(i, i + gap)) { swap(i, i + gap); sorted = false; }
    }
  }
}`,
            python: `def comb_sort(arr):
    n = len(arr); gap = n; shrink = 1.3; sorted = False
    while not sorted:
        gap = int(gap / shrink)
        if gap <= 1: gap = 1; sorted = True
        for i in range(n - gap):
            if arr[i] > arr[i + gap]:
                arr[i], arr[i + gap] = arr[i + gap], arr[i]
                sorted = False`,
            cpp: `void combSort(int arr[], int n) {
    int gap = n; float shrink = 1.3; bool sorted = false;
    while (!sorted) {
        gap = (int)(gap / shrink);
        if (gap <= 1) { gap = 1; sorted = true; }
        for (int i = 0; i + gap < n; i++) {
            if (arr[i] > arr[i + gap]) {
                swap(arr[i], arr[i + gap]); sorted = false;
            }
        }
    }
}`,
            java: `public static void combSort(int[] arr) {
    int gap = arr.length; float shrink = 1.3f; boolean sorted = false;
    while (!sorted) {
        gap = (int)(gap / shrink);
        if (gap <= 1) { gap = 1; sorted = true; }
        for (int i = 0; i + gap < arr.length; i++) {
            if (arr[i] > arr[i + gap]) {
                int temp = arr[i]; arr[i] = arr[i + gap]; arr[i + gap] = temp;
                sorted = false;
            }
        }
    }
}`
        },
        introsort: {
            name: "Introsort",
            best: "O(n log n)",
            avg: "O(n log n)",
            worst: "O(n log n)",
            space: "O(log n)",
            stable: "No",
            working: "Picks quick sort on start, but checks recursion depth. Switches to heap sort if max depth exceeded, avoiding O(n²) quick sort worst-case.",
            uses: "Serves as the default sorting routine inside C++ Standard Template Library (std::sort).",
            js: `function introSort(arr) {
  let maxdepth = Math.floor(Math.log(size()) * 2);
  runIntroSort(0, size() - 1, maxdepth);
}`,
            python: `def introsort(arr):
    # Implements recursive Quick Sort partitions. If depth exceeds
    # 2*log(n), switches execution block to Heap Sort.`,
            cpp: `void introsort(int arr[], int low, int high, int depthLimit) {
    // Combines Quick, Heap, and Insertion sort.
    // Highly efficient STL standard sorting engine.
}`,
            java: `public static void introsort(int[] arr) {
    // Hybrid introspective O(n log n) implementation.
}`
        },
        cocktail: {
            name: "Cocktail Sort",
            best: "O(n)",
            avg: "O(n²)",
            worst: "O(n²)",
            space: "O(1)",
            stable: "Yes",
            working: "Bidirectional bubble sort. Bubbles elements forward to the end, then sweeps backwards to place smaller elements at front.",
            uses: "Minimizes slow-moving smaller elements (turtles) at the bottom of standard bubble sort arrays.",
            js: `function cocktailSort(arr) {
  let start = 0, end = size() - 1, swapped = true;
  while (swapped) {
    swapped = false;
    for (let i = start; i < end; i++) {
      if (compare(i, i + 1)) { swap(i, i + 1); swapped = true; }
    }
    if (!swapped) break;
    swapped = false; end--;
    for (let i = end - 1; i >= start; i--) {
      if (compare(i, i + 1)) { swap(i, i + 1); swapped = true; }
    }
    start++;
  }
}`,
            python: `def cocktail_sort(arr):
    n = len(arr); start = 0; end = n - 1; swapped = True
    while swapped:
        swapped = False
        for i in range(start, end):
            if arr[i] > arr[i + 1]:
                arr[i], arr[i + 1] = arr[i + 1], arr[i]; swapped = True
        if not swapped: break
        swapped = False; end -= 1
        for i in range(end - 1, start - 1, -1):
            if arr[i] > arr[i + 1]:
                arr[i], arr[i + 1] = arr[i + 1], arr[i]; swapped = True
        start += 1`,
            cpp: `void cocktailSort(int arr[], int n) {
    bool swapped = true; int start = 0, end = n - 1;
    while (swapped) {
        swapped = false;
        for (int i = start; i < end; ++i) {
            if (arr[i] > arr[i + 1]) { swap(arr[i], arr[i + 1]); swapped = true; }
        }
        if (!swapped) break;
        swapped = false; --end;
        for (int i = end - 1; i >= start; --i) {
            if (arr[i] > arr[i + 1]) { swap(arr[i], arr[i + 1]); swapped = true; }
        }
        ++start;
    }
}`,
            java: `public static void cocktailSort(int[] arr) {
    boolean swapped = true; int start = 0, end = arr.length - 1;
    while (swapped) {
        swapped = false;
        for (int i = start; i < end; i++) {
            if (arr[i] > arr[i + 1]) {
                int temp = arr[i]; arr[i] = arr[i + 1]; arr[i + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break;
        swapped = false; end--;
        for (int i = end - 1; i >= start; i--) {
            if (arr[i] > arr[i + 1]) {
                int temp = arr[i]; arr[i] = arr[i + 1]; arr[i + 1] = temp;
                swapped = true;
            }
        }
        start++;
    }
}`
        },
        gnome: {
            name: "Gnome Sort",
            best: "O(n)",
            avg: "O(n²)",
            worst: "O(n²)",
            space: "O(1)",
            stable: "Yes",
            working: "Gnome sort scans keys. If correct, gnome steps forward. If out of order, gnome swaps items and steps backward.",
            uses: "Incredibly simple structure. Requires only one loop control variable, although slow on unsorted lists.",
            js: `function gnomeSort(arr) {
  let index = 0, n = size();
  while (index < n) {
    if (index === 0) index++;
    if (!compare(index - 1, index)) { index++; }
    else { swap(index, index - 1); index--; }
  }
}`,
            python: `def gnome_sort(arr):
    index = 0; n = len(arr)
    while index < n:
        if index == 0: index += 1
        if arr[index] >= arr[index - 1]: index += 1
        else:
            arr[index], arr[index - 1] = arr[index - 1], arr[index]
            index -= 1`,
            cpp: `void gnomeSort(int arr[], int n) {
    int index = 0;
    while (index < n) {
        if (index == 0) index++;
        if (arr[index] >= arr[index - 1]) index++;
        else { swap(arr[index], arr[index - 1]); index--; }
    }
}`,
            java: `public static void gnomeSort(int[] arr) {
    int index = 0;
    while (index < arr.length) {
        if (index == 0) index++;
        if (arr[index] >= arr[index - 1]) index++;
        else {
            int temp = arr[index]; arr[index] = arr[index - 1]; arr[index - 1] = temp;
            index--;
        }
    }
}`
        },
        bogo: {
            name: "Bogo Sort",
            best: "O(n)",
            avg: "O(n · n!)",
            worst: "Infinite",
            space: "O(1)",
            stable: "No",
            working: "Shuffles list elements randomly until elements happen to arrange in sorted order. Highly inefficient.",
            uses: "Mainly educational or comedic reference. Never used in production pipelines.",
            js: `function bogoSort(arr) {
  while (!isSorted(arr)) {
    shuffle(arr);
  }
}`,
            python: `import random
def bogo_sort(arr):
    while not all(arr[i] <= arr[i+1] for i in range(len(arr)-1)):
        random.shuffle(arr)`,
            cpp: `void bogoSort(int arr[], int n) {
    while (!isSorted(arr, n)) {
        for (int i = 0; i < n; i++) swap(arr[i], arr[rand() % n]);
    }
}`,
            java: `public static void bogoSort(int[] arr) {
    while (!isSorted(arr)) {
        for (int i = arr.length - 1; i > 0; i--) {
            int j = (int)(Math.random() * (i + 1));
            int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
        }
    }
}`
        },
        bitonic: {
            name: "Bitonic Sort",
            best: "O(n log² n)",
            avg: "O(n log² n)",
            worst: "O(n log² n)",
            space: "O(n log² n)",
            stable: "No",
            working: "Parallel sorting network. Constructs bitonic sequences (where values grow then shrink), and recursively splits and merges.",
            uses: "Highly suited for hardware circuits (FPGAs) or parallel graphics pipeline processors (GPUs).",
            js: `function bitonicSort(arr, low, cnt, dir) {
  if (cnt > 1) {
    let k = Math.floor(cnt/2);
    bitonicSort(arr, low, k, 1);
    bitonicSort(arr, low + k, k, 0);
    bitonicMerge(arr, low, cnt, dir);
  }
}`,
            python: `def bitonic_sort(low, cnt, dire):
    if cnt > 1:
        k = cnt // 2
        bitonic_sort(low, k, 1)
        bitonic_sort(low + k, k, 0)
        bitonic_merge(low, cnt, dire)`,
            cpp: `void bitonicSort(int arr[], int low, int cnt, int dir) {
    if (cnt > 1) {
        int k = cnt / 2;
        bitonicSort(arr, low, k, 1);
        bitonicSort(arr, low + k, k, 0);
        bitonicMerge(arr, low, cnt, dir);
    }
}`,
            java: `public static void bitonicSort(int[] arr, int low, int cnt, int dir) {
    if (cnt > 1) {
        int k = cnt / 2;
        bitonicSort(arr, low, k, 1);
        bitonicSort(arr, low + k, k, 0);
        bitonicMerge(arr, low, cnt, dir);
    }
}`
        }
    },

    // 2. Bubble Sort Recorder
    bubble: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        for (let i = 0; i < n - 1; i++) {
            trace.push({ state: [...arr], line: 2, highlights: [], highlightType: 'none', comps, swaps });
            for (let j = 0; j < n - i - 1; j++) {
                comps++;
                trace.push({ state: [...arr], line: 4, highlights: [j, j + 1], highlightType: 'compare', comps, swaps });
                if (arr[j] > arr[j + 1]) {
                    swaps++;
                    let temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    trace.push({ state: [...arr], line: 7, highlights: [j, j + 1], highlightType: 'swap', comps, swaps });
                }
            }
        }

        trace.push({ state: [...arr], line: 12, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 3. Selection Sort Recorder
    selection: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;
            trace.push({ state: [...arr], line: 3, highlights: [minIdx], highlightType: 'pivot', comps, swaps });
            for (let j = i + 1; j < n; j++) {
                comps++;
                trace.push({ state: [...arr], line: 5, highlights: [j, minIdx], highlightType: 'compare', comps, swaps });
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                    trace.push({ state: [...arr], line: 6, highlights: [minIdx], highlightType: 'pivot', comps, swaps });
                }
            }
            if (minIdx !== i) {
                swaps++;
                let temp = arr[i];
                arr[i] = arr[minIdx];
                arr[minIdx] = temp;
                trace.push({ state: [...arr], line: 11, highlights: [i, minIdx], highlightType: 'swap', comps, swaps });
            }
        }

        trace.push({ state: [...arr], line: 15, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 4. Insertion Sort Recorder
    insertion: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        for (let i = 1; i < n; i++) {
            let key = arr[i];
            let j = i - 1;
            trace.push({ state: [...arr], line: 3, highlights: [i], highlightType: 'pivot', comps, swaps });

            while (j >= 0) {
                comps++;
                trace.push({ state: [...arr], line: 5, highlights: [j, j + 1], highlightType: 'compare', comps, swaps });
                if (arr[j] > key) {
                    swaps++;
                    arr[j + 1] = arr[j];
                    trace.push({ state: [...arr], line: 6, highlights: [j, j + 1], highlightType: 'swap', comps, swaps });
                    j = j - 1;
                } else {
                    break;
                }
            }
            swaps++;
            arr[j + 1] = key;
            trace.push({ state: [...arr], line: 9, highlights: [j + 1], highlightType: 'swap', comps, swaps });
        }

        trace.push({ state: [...arr], line: 12, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 5. Quick Sort Recorder
    quick: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        function runQuickSort(low, high) {
            trace.push({ state: [...arr], line: 1, highlights: [], highlightType: 'none', comps, swaps });
            if (low < high) {
                let pi = runPartition(low, high);
                runQuickSort(low, pi - 1);
                runQuickSort(pi + 1, high);
            }
        }

        function runPartition(low, high) {
            let pivot = arr[high];
            trace.push({ state: [...arr], line: 8, highlights: [high], highlightType: 'pivot', comps, swaps });
            let i = low - 1;
            for (let j = low; j < high; j++) {
                comps++;
                trace.push({ state: [...arr], line: 11, highlights: [j, high], highlightType: 'compare', comps, swaps });
                if (arr[j] < pivot) {
                    i++;
                    swaps++;
                    let temp = arr[i];
                    arr[i] = arr[j];
                    arr[j] = temp;
                    trace.push({ state: [...arr], line: 12, highlights: [i, j], highlightType: 'swap', comps, swaps });
                }
            }
            swaps++;
            let temp = arr[i + 1];
            arr[i + 1] = arr[high];
            arr[high] = temp;
            trace.push({ state: [...arr], line: 15, highlights: [i + 1, high], highlightType: 'swap', comps, swaps });
            return i + 1;
        }

        runQuickSort(0, arr.length - 1);
        trace.push({ state: [...arr], line: 5, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 6. Merge Sort Recorder
    merge: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        function runMergeSort(l, r) {
            trace.push({ state: [...arr], line: 1, highlights: [], highlightType: 'none', comps, swaps });
            if (l >= r) return;
            let m = l + Math.floor((r - l) / 2);
            runMergeSort(l, m);
            runMergeSort(m + 1, r);
            runMerge(l, m, r);
        }

        function runMerge(l, m, r) {
            let n1 = m - l + 1, n2 = r - m;
            let L = arr.slice(l, m + 1), R = arr.slice(m + 1, r + 1);

            trace.push({
                state: [...arr],
                line: 9,
                highlights: Array.from({ length: r - l + 1 }, (_, k) => l + k),
                highlightType: 'pivot',
                comps,
                swaps
            });

            let i = 0, j = 0, k = l;
            while (i < n1 && j < n2) {
                comps++;
                trace.push({ state: [...arr], line: 13, highlights: [l + i, m + 1 + j], highlightType: 'compare', comps, swaps });
                if (L[i] <= R[j]) {
                    swaps++;
                    arr[k] = L[i];
                    i++;
                } else {
                    swaps++;
                    arr[k] = R[j];
                    j++;
                }
                trace.push({ state: [...arr], line: 14, highlights: [k], highlightType: 'swap', comps, swaps });
                k++;
            }
            while (i < n1) {
                swaps++;
                arr[k] = L[i];
                trace.push({ state: [...arr], line: 14, highlights: [k], highlightType: 'swap', comps, swaps });
                i++;
                k++;
            }
            while (j < n2) {
                swaps++;
                arr[k] = R[j];
                trace.push({ state: [...arr], line: 14, highlights: [k], highlightType: 'swap', comps, swaps });
                j++;
                k++;
            }
        }

        runMergeSort(0, arr.length - 1);
        trace.push({ state: [...arr], line: 5, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 7. Heap Sort Recorder
    heap: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        function heapify(size, i) {
            let largest = i;
            let l = 2 * i + 1;
            let r = 2 * i + 2;

            if (l < size) {
                comps++;
                trace.push({ state: [...arr], line: 2, highlights: [l, largest], highlightType: 'compare', comps, swaps });
                if (arr[l] > arr[largest]) largest = l;
            }
            if (r < size) {
                comps++;
                trace.push({ state: [...arr], line: 2, highlights: [r, largest], highlightType: 'compare', comps, swaps });
                if (arr[r] > arr[largest]) largest = r;
            }

            if (largest !== i) {
                swaps++;
                let temp = arr[i];
                arr[i] = arr[largest];
                arr[largest] = temp;
                trace.push({ state: [...arr], line: 5, highlights: [i, largest], highlightType: 'swap', comps, swaps });
                heapify(size, largest);
            }
        }

        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
        for (let i = n - 1; i > 0; i--) {
            swaps++;
            let temp = arr[0];
            arr[0] = arr[i];
            arr[i] = temp;
            trace.push({ state: [...arr], line: 4, highlights: [0, i], highlightType: 'swap', comps, swaps });
            heapify(i, 0);
        }

        trace.push({ state: [...arr], line: 7, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 8. Counting Sort Recorder
    counting: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        const getVal = (x) => typeof x === 'string' ? x.charCodeAt(0) : x;

        let minVal = 1000000;
        let maxVal = -1000000;
        for (let i = 0; i < n; i++) {
            let val = getVal(arr[i]);
            if (val < minVal) minVal = val;
            if (val > maxVal) maxVal = val;
        }

        let range = maxVal - minVal + 1;
        let count = Array(range).fill(0);

        for (let i = 0; i < n; i++) {
            comps++;
            let val = getVal(arr[i]);
            count[val - minVal]++;
            trace.push({ 
                state: [...arr], 
                line: 12, 
                highlights: [i], 
                highlightType: 'compare', 
                comps, 
                swaps,
                helperArray: [...count],
                helperMin: minVal
            });
        }

        let idx = 0;
        for (let i = 0; i < range; i++) {
            while (count[i] > 0) {
                swaps++;
                let originalVal = typeof arr[0] === 'string' ? String.fromCharCode(i + minVal) : (i + minVal);
                arr[idx] = originalVal;
                count[i]--;
                trace.push({ 
                    state: [...arr], 
                    line: 18, 
                    highlights: [idx], 
                    highlightType: 'swap', 
                    comps, 
                    swaps,
                    helperArray: [...count],
                    helperMin: minVal
                });
                idx++;
            }
        }

        trace.push({ state: [...arr], line: 21, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 9. Radix Sort Recorder
    radix: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        let maxVal = Math.max(...arr);

        function countingSortForRadix(exp) {
            let output = Array(n).fill(0);
            let count = Array(10).fill(0);

            for (let i = 0; i < n; i++) {
                let digit = Math.floor(arr[i] / exp) % 10;
                count[digit]++;
                trace.push({ state: [...arr], line: 2, highlights: [i], highlightType: 'compare', comps, swaps });
            }
            for (let i = 1; i < 10; i++) count[i] += count[i - 1];
            for (let i = n - 1; i >= 0; i--) {
                let digit = Math.floor(arr[i] / exp) % 10;
                output[count[digit] - 1] = arr[i];
                count[digit]--;
            }
            for (let i = 0; i < n; i++) {
                swaps++;
                arr[i] = output[i];
                trace.push({ state: [...arr], line: 3, highlights: [i], highlightType: 'swap', comps, swaps });
            }
        }

        for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
            countingSortForRadix(exp);
        }

        trace.push({ state: [...arr], line: 4, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 10. Bucket Sort Recorder
    bucket: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        let min = Math.min(...arr);
        let max = Math.max(...arr);
        if (min === max) {
            trace.push({ state: [...arr], line: 4, highlights: [], highlightType: 'sorted', comps, swaps });
            return { trace, comps, swaps };
        }

        let bucketCount = 5;
        let buckets = Array.from({ length: bucketCount }, () => []);

        for (let i = 0; i < n; i++) {
            let bucketIndex = Math.floor(((arr[i] - min) / (max - min)) * (bucketCount - 1));
            buckets[bucketIndex].push(arr[i]);
            trace.push({ state: [...arr], line: 2, highlights: [i], highlightType: 'compare', comps, swaps });
        }

        let idx = 0;
        for (let i = 0; i < bucketCount; i++) {
            let bucket = buckets[i];
            for (let p = 1; p < bucket.length; p++) {
                let key = bucket[p];
                let q = p - 1;
                while (q >= 0 && bucket[q] > key) {
                    comps++;
                    bucket[q + 1] = bucket[q];
                    q--;
                }
                bucket[q + 1] = key;
            }
            for (let p = 0; p < bucket.length; p++) {
                swaps++;
                arr[idx] = bucket[p];
                trace.push({ state: [...arr], line: 3, highlights: [idx], highlightType: 'swap', comps, swaps });
                idx++;
            }
        }

        trace.push({ state: [...arr], line: 4, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 11. Timsort Recorder
    timsort: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        let RUN = 8;
        for (let i = 0; i < n; i += RUN) {
            let end = Math.min(i + RUN - 1, n - 1);
            for (let p = i + 1; p <= end; p++) {
                let key = arr[p];
                let q = p - 1;
                while (q >= i) {
                    comps++;
                    trace.push({ state: [...arr], line: 2, highlights: [q, q+1], highlightType: 'compare', comps, swaps });
                    if (arr[q] > key) {
                        swaps++;
                        arr[q + 1] = arr[q];
                        trace.push({ state: [...arr], line: 2, highlights: [q, q+1], highlightType: 'swap', comps, swaps });
                        q--;
                    } else break;
                }
                swaps++;
                arr[q + 1] = key;
                trace.push({ state: [...arr], line: 2, highlights: [q+1], highlightType: 'swap', comps, swaps });
            }
        }

        for (let size = RUN; size < n; size = 2 * size) {
            for (let left = 0; left < n; left += 2 * size) {
                let mid = left + size - 1;
                let right = Math.min(left + 2 * size - 1, n - 1);
                if (mid < right) {
                    let n1 = mid - left + 1, n2 = right - mid;
                    let L = arr.slice(left, mid + 1), R = arr.slice(mid + 1, right + 1);
                    let i = 0, j = 0, k = left;
                    while (i < n1 && j < n2) {
                        comps++;
                        trace.push({ state: [...arr], line: 3, highlights: [left+i, mid+1+j], highlightType: 'compare', comps, swaps });
                        if (L[i] <= R[j]) {
                            swaps++;
                            arr[k] = L[i]; i++;
                        } else {
                            swaps++;
                            arr[k] = R[j]; j++;
                        }
                        trace.push({ state: [...arr], line: 3, highlights: [k], highlightType: 'swap', comps, swaps });
                        k++;
                    }
                    while (i < n1) {
                        swaps++;
                        arr[k] = L[i];
                        trace.push({ state: [...arr], line: 3, highlights: [k], highlightType: 'swap', comps, swaps });
                        i++; k++;
                    }
                    while (j < n2) {
                        swaps++;
                        arr[k] = R[j];
                        trace.push({ state: [...arr], line: 3, highlights: [k], highlightType: 'swap', comps, swaps });
                        j++; k++;
                    }
                }
            }
        }

        trace.push({ state: [...arr], line: 4, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 12. Shell Sort Recorder
    shell: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
            for (let i = gap; i < n; i++) {
                let temp = arr[i];
                let j = i;
                while (j >= gap) {
                    comps++;
                    trace.push({ state: [...arr], line: 3, highlights: [j - gap, j], highlightType: 'compare', comps, swaps });
                    if (arr[j - gap] > temp) {
                        swaps++;
                        arr[j] = arr[j - gap];
                        trace.push({ state: [...arr], line: 3, highlights: [j - gap, j], highlightType: 'swap', comps, swaps });
                        j -= gap;
                    } else break;
                }
                swaps++;
                arr[j] = temp;
                trace.push({ state: [...arr], line: 3, highlights: [j], highlightType: 'swap', comps, swaps });
            }
        }

        trace.push({ state: [...arr], line: 4, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 13. Comb Sort Recorder
    comb: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        let gap = n;
        let shrink = 1.3;
        let sorted = false;

        while (!sorted) {
            gap = Math.floor(gap / shrink);
            if (gap <= 1) { gap = 1; sorted = true; }
            for (let i = 0; i + gap < n; i++) {
                comps++;
                trace.push({ state: [...arr], line: 3, highlights: [i, i + gap], highlightType: 'compare', comps, swaps });
                if (arr[i] > arr[i + gap]) {
                    swaps++;
                    let temp = arr[i];
                    arr[i] = arr[i + gap];
                    arr[i + gap] = temp;
                    trace.push({ state: [...arr], line: 3, highlights: [i, i + gap], highlightType: 'swap', comps, swaps });
                    sorted = false;
                }
            }
        }

        trace.push({ state: [...arr], line: 4, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 14. Introsort Recorder
    introsort: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        let maxdepth = Math.floor(Math.log(n) * 2);

        function introsortUtil(low, high, depthLimit) {
            if (high - low < 4) {
                for (let p = low + 1; p <= high; p++) {
                    let key = arr[p];
                    let q = p - 1;
                    while (q >= low && arr[q] > key) {
                        comps++; swaps++;
                        arr[q + 1] = arr[q];
                        trace.push({ state: [...arr], line: 1, highlights: [q, q + 1], highlightType: 'compare', comps, swaps });
                        q--;
                    }
                    arr[q + 1] = key;
                }
                return;
            }
            if (depthLimit === 0) {
                heapsortUtil(low, high);
                return;
            }
            let pivotIndex = partition(low, high);
            introsortUtil(low, pivotIndex - 1, depthLimit - 1);
            introsortUtil(pivotIndex + 1, high, depthLimit - 1);
        }

        function partition(low, high) {
            let pivot = arr[high];
            let i = low - 1;
            for (let j = low; j < high; j++) {
                comps++;
                trace.push({ state: [...arr], line: 2, highlights: [j, high], highlightType: 'compare', comps, swaps });
                if (arr[j] < pivot) {
                    i++; swaps++;
                    let temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
                    trace.push({ state: [...arr], line: 2, highlights: [i, j], highlightType: 'swap', comps, swaps });
                }
            }
            swaps++;
            let temp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = temp;
            trace.push({ state: [...arr], line: 2, highlights: [i + 1, high], highlightType: 'swap', comps, swaps });
            return i + 1;
        }

        function heapsortUtil(low, high) {
            let size = high - low + 1;
            function heapify(sz, idx) {
                let largest = idx;
                let l = 2 * idx + 1, r = 2 * idx + 2;
                if (l < sz) { comps++; if (arr[low + l] > arr[low + largest]) largest = l; }
                if (r < sz) { comps++; if (arr[low + r] > arr[low + largest]) largest = r; }
                if (largest !== idx) {
                    swaps++;
                    let temp = arr[low + idx]; arr[low + idx] = arr[low + largest]; arr[low + largest] = temp;
                    trace.push({ state: [...arr], line: 3, highlights: [low + idx, low + largest], highlightType: 'swap', comps, swaps });
                    heapify(sz, largest);
                }
            }
            for (let i = Math.floor(size / 2) - 1; i >= 0; i--) heapify(size, i);
            for (let i = size - 1; i > 0; i--) {
                swaps++;
                let temp = arr[low]; arr[low] = arr[low + i]; arr[low + i] = temp;
                trace.push({ state: [...arr], line: 3, highlights: [low, low + i], highlightType: 'swap', comps, swaps });
                heapify(i, 0);
            }
        }

        introsortUtil(0, n - 1, maxdepth);
        trace.push({ state: [...arr], line: 4, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 15. Cocktail Sort Recorder
    cocktail: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        let start = 0, end = n - 1, swapped = true;
        while (swapped) {
            swapped = false;
            for (let i = start; i < end; i++) {
                comps++;
                trace.push({ state: [...arr], line: 4, highlights: [i, i + 1], highlightType: 'compare', comps, swaps });
                if (arr[i] > arr[i + 1]) {
                    swaps++;
                    let temp = arr[i]; arr[i] = arr[i + 1]; arr[i + 1] = temp;
                    trace.push({ state: [...arr], line: 5, highlights: [i, i + 1], highlightType: 'swap', comps, swaps });
                    swapped = true;
                }
            }
            if (!swapped) break;
            swapped = false; end--;
            for (let i = end - 1; i >= start; i--) {
                comps++;
                trace.push({ state: [...arr], line: 8, highlights: [i, i + 1], highlightType: 'compare', comps, swaps });
                if (arr[i] > arr[i + 1]) {
                    swaps++;
                    let temp = arr[i]; arr[i] = arr[i + 1]; arr[i + 1] = temp;
                    trace.push({ state: [...arr], line: 9, highlights: [i, i + 1], highlightType: 'swap', comps, swaps });
                    swapped = true;
                }
            }
            start++;
        }

        trace.push({ state: [...arr], line: 12, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 16. Gnome Sort Recorder
    gnome: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        let index = 0;
        while (index < n) {
            if (index === 0) index++;
            comps++;
            trace.push({ state: [...arr], line: 2, highlights: [index - 1, index], highlightType: 'compare', comps, swaps });
            if (arr[index] >= arr[index - 1]) {
                index++;
            } else {
                swaps++;
                let temp = arr[index]; arr[index] = arr[index - 1]; arr[index - 1] = temp;
                trace.push({ state: [...arr], line: 3, highlights: [index - 1, index], highlightType: 'swap', comps, swaps });
                index--;
            }
        }

        trace.push({ state: [...arr], line: 4, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 17. Bogo Sort Recorder
    bogo: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        function isSorted() {
            for (let i = 1; i < n; i++) {
                comps++;
                if (arr[i] < arr[i - 1]) return false;
            }
            return true;
        }

        function shuffle() {
            for (let i = n - 1; i > 0; i--) {
                let j = Math.floor(Math.random() * (i + 1));
                swaps++;
                let temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
            }
        }

        let tries = 0;
        const maxAttempts = 150;
        while (!isSorted() && tries < maxAttempts) {
            shuffle();
            trace.push({ state: [...arr], line: 2, highlights: [], highlightType: 'swap', comps, swaps });
            tries++;
        }

        trace.push({ state: [...arr], line: 3, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 18. Bitonic Sort Recorder
    bitonic: function(initialArr) {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let n = arr.length;

        trace.push({ state: [...arr], line: 0, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });

        function compAndSwap(i, j, direc) {
            comps++;
            trace.push({ state: [...arr], line: 2, highlights: [i, j], highlightType: 'compare', comps, swaps });
            if ((direc === 1 && arr[i] > arr[j]) || (direc === 0 && arr[i] < arr[j])) {
                swaps++;
                let temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
                trace.push({ state: [...arr], line: 3, highlights: [i, j], highlightType: 'swap', comps, swaps });
            }
        }

        function bitonicMerge(low, cnt, direc) {
            if (cnt > 1) {
                let k = Math.floor(cnt / 2);
                for (let i = low; i < low + k; i++) {
                    compAndSwap(i, i + k, direc);
                }
                bitonicMerge(low, k, direc);
                bitonicMerge(low + k, k, direc);
            }
        }

        function bitonicSortUtil(low, cnt, direc) {
            if (cnt > 1) {
                let k = Math.floor(cnt / 2);
                bitonicSortUtil(low, k, 1);
                bitonicSortUtil(low + k, k, 0);
                bitonicMerge(low, cnt, direc);
            }
        }

        bitonicSortUtil(0, n, 1);

        trace.push({ state: [...arr], line: 4, highlights: [], highlightType: 'sorted', comps, swaps });
        return { trace, comps, swaps };
    },

    // 19. Custom Multi-Language Sandbox Run
    customRun: function(initialArr, userCodeString, lang = 'js') {
        let arr = [...initialArr];
        let trace = [];
        let comps = 0;
        let swaps = 0;
        let size = arr.length;

        let ops = 0;
        const maxOps = 10000;
        const checkOps = () => {
            ops++;
            if (ops > maxOps) {
                throw new Error("Execution limit exceeded (infinite loop detected). Limit: 10,000 operations.");
            }
        };

        const api = {
            size: () => {
                checkOps();
                return size;
            },
            get: (i) => {
                checkOps();
                if (i < 0 || i >= size) throw new Error("Index out of bounds reading index: " + i);
                return arr[i];
            },
            compare: (i, j) => {
                checkOps();
                if (i < 0 || i >= size || j < 0 || j >= size) {
                    throw new Error(`Comparison index out of bounds: compare(${i}, ${j})`);
                }
                comps++;
                trace.push({ state: [...arr], line: -1, highlights: [i, j], highlightType: 'compare', comps, swaps });
                return arr[i] > arr[j];
            },
            swap: (i, j) => {
                checkOps();
                if (i < 0 || i >= size || j < 0 || j >= size) {
                    throw new Error(`Swap index out of bounds: swap(${i}, ${j})`);
                }
                swaps++;
                let tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
                trace.push({ state: [...arr], line: -1, highlights: [i, j], highlightType: 'swap', comps, swaps });
            },
            set: (i, val) => {
                checkOps();
                if (i < 0 || i >= size) {
                    throw new Error(`Write index out of bounds: set(${i}, ${val})`);
                }
                swaps++;
                arr[i] = val;
                trace.push({ state: [...arr], line: -1, highlights: [i], highlightType: 'swap', comps, swaps });
            }
        };

        // JS Proxy to intercept direct array index access (e.g. arr[i] = val, arr[i] > x)
        const arrProxy = new Proxy(arr, {
            get(target, prop) {
                const index = Number(prop);
                if (!isNaN(index) && prop !== '') {
                    return api.get(index);
                }
                if (prop === 'length') {
                    return api.size();
                }
                return Reflect.get(target, prop);
            },
            set(target, prop, value) {
                const index = Number(prop);
                if (!isNaN(index) && prop !== '') {
                    api.set(index, value);
                    return true;
                }
                return Reflect.set(target, prop, value);
            }
        });

        // Local transpiler functions
        function transpilePythonToJS(code) {
            let lines = code.split('\n');
            let jsLines = [];
            let indentStack = [0];
            let hasDef = false;
            let funcName = "";

            for (let i = 0; i < lines.length; i++) {
                let line = lines[i];
                if (line.trim() === '') continue;

                let matchIndent = line.match(/^(\s*)/);
                let indent = matchIndent ? matchIndent[1].length : 0;
                let trimmed = line.trim();

                if (trimmed.startsWith('#')) {
                    jsLines.push('//' + trimmed.slice(1));
                    continue;
                }

                while (indent < indentStack[indentStack.length - 1]) {
                    indentStack.pop();
                    jsLines.push(' '.repeat(indentStack[indentStack.length - 1]) + '}');
                }

                if (indent > indentStack[indentStack.length - 1]) {
                    indentStack.push(indent);
                }

                let processed = trimmed;

                if (processed.startsWith('def ')) {
                    let defMatch = processed.match(/^def\s+(\w+)\s*\(([^)]*)\)\s*:/);
                    if (defMatch) {
                        funcName = defMatch[1];
                        hasDef = true;
                        processed = `function ${funcName}(${defMatch[2]}) {`;
                    }
                } else if (processed.startsWith('for ') && processed.includes(' in range(')) {
                    let loopMatch = processed.match(/^for\s+(\w+)\s+in\s+range\s*\(([^)]+)\)\s*:/);
                    if (loopMatch) {
                        let varName = loopMatch[1];
                        let rangeArgs = loopMatch[2].split(',').map(s => s.trim());
                        if (rangeArgs.length === 1) {
                            processed = `for (let ${varName} = 0; ${varName} < ${rangeArgs[0]}; ${varName}++) {`;
                        } else if (rangeArgs.length === 2) {
                            processed = `for (let ${varName} = ${rangeArgs[0]}; ${varName} < ${rangeArgs[1]}; ${varName}++) {`;
                        } else if (rangeArgs.length === 3) {
                            processed = `for (let ${varName} = ${rangeArgs[0]}; ${varName} < ${rangeArgs[1]}; ${varName} += ${rangeArgs[2]}) {`;
                        }
                    }
                } else if (processed.startsWith('if ') && processed.endsWith(':')) {
                    let cond = processed.substring(3, processed.length - 1).trim();
                    processed = `if (${cond}) {`;
                } else if (processed.startsWith('elif ') && processed.endsWith(':')) {
                    let cond = processed.substring(5, processed.length - 1).trim();
                    processed = `else if (${cond}) {`;
                } else if (processed === 'else:') {
                    processed = 'else {';
                } else if (processed.startsWith('while ') && processed.endsWith(':')) {
                    let cond = processed.substring(6, processed.length - 1).trim();
                    processed = `while (${cond}) {`;
                }

                // General translations
                processed = processed.replace(/\blen\s*\(\s*arr\s*\)/g, 'size()');
                processed = processed.replace(/\blen\s*\(\s*([^)]+)\s*\)/g, '($1).length');
                
                // Rewrite parallel swap: arr[i], arr[j] = arr[j], arr[i]
                processed = processed.replace(/arr\s*\[([^\]]+)\]\s*,\s*arr\s*\[([^\]]+)\]\s*=\s*arr\s*\[\2\]\s*,\s*arr\s*\[\1\]/g, 'swap($1, $2)');

                // Python logical conversions
                processed = processed.replace(/\band\b/g, '&&');
                processed = processed.replace(/\bor\b/g, '||');
                processed = processed.replace(/\bnot\b/g, '!');
                processed = processed.replace(/\bTrue\b/g, 'true');
                processed = processed.replace(/\bFalse\b/g, 'false');
                processed = processed.replace(/\bNone\b/g, 'null');

                jsLines.push(' '.repeat(indent) + processed);
            }

            while (indentStack.length > 1) {
                indentStack.pop();
                jsLines.push(' '.repeat(indentStack[indentStack.length - 1]) + '}');
            }

            let output = jsLines.join('\n');
            if (hasDef && funcName) {
                output += `\n${funcName}(arr);`;
            }
            return output;
        }

        function transpileCppJavaToJS(code) {
            let processed = code;
            
            // 1. Strip includes, namespaces, imports
            processed = processed.replace(/#include\s+<[^>]+>/g, '');
            processed = processed.replace(/using\s+namespace\s+\w+;/g, '');
            processed = processed.replace(/import\s+[\w.]+;/g, '');

            // 2. Remove standard accessibility and memory modifiers
            processed = processed.replace(/\b(public|static|private|protected|final|const)\b/g, ' ');

            // 3. Strip class headers
            processed = processed.replace(/\bclass\s+\w+\s*\{/g, '');

            // 4. Translate function signatures
            let funcRegex = /\b(void|int|double|float|char|bool|boolean|String)\s+(\w+)\s*\(([^)]*)\)/g;
            let match;
            let funcs = [];
            while ((match = funcRegex.exec(processed)) !== null) {
                funcs.push({
                    fullMatch: match[0],
                    name: match[2],
                    params: match[3]
                });
            }

            funcs.forEach(f => {
                let params = f.params.split(',').map(p => {
                    let cleaned = p.trim()
                        .replace(/\[\s*\]/g, '') 
                        .replace(/\b(int|double|float|char|bool|boolean|String)\b/g, '') 
                        .trim();
                    return cleaned.split(/\s+/).pop(); 
                }).filter(p => p !== '');

                let cleanedParams = params.join(', ');
                processed = processed.replace(f.fullMatch, `function ${f.name}(${cleanedParams})`);
                
                if (params.length > 1) {
                    processed += `\n${f.name}(arr, size());`;
                } else {
                    processed += `\n${f.name}(arr);`;
                }
            });

            // 5. Replace swaps: swap(arr[j], arr[j+1])
            processed = processed.replace(/\b(?:std::)?swap\s*\(\s*arr\s*\[([^\]]+)\]\s*,\s*arr\s*\[([^\]]+)\]\s*\)/g, 'swap($1, $2)');

            // 6. Replace types with variable lets
            processed = processed.replace(/\b(int|double|float|char|long|short|unsigned|signed|auto|bool|boolean|String)\b(?!\s*\[)/g, 'let');

            // 7. Array sizes
            processed = processed.replace(/\barr\s*\.\s*length\b/g, 'size()');
            processed = processed.replace(/sizeof\s*\(\s*arr\s*\)\s*\/\s*sizeof\s*\(\s*arr\s*\[\s*0\s*\]\s*\)/g, 'size()');

            return processed;
        }

        let transpiledCode = userCodeString;
        if (lang === 'python') {
            transpiledCode = transpilePythonToJS(userCodeString);
        } else if (lang === 'cpp' || lang === 'java') {
            transpiledCode = transpileCppJavaToJS(userCodeString);
        }

        try {
            const runner = new Function('size', 'get', 'compare', 'swap', 'set', 'arr', `
                try {
                    ${transpiledCode}
                } catch(e) {
                    throw e;
                }
            `);

            trace.push({ state: [...arr], line: -1, highlights: [], highlightType: 'none', comps: 0, swaps: 0 });
            runner(api.size, api.get, api.compare, api.swap, api.set, arrProxy);
            trace.push({ state: [...arr], line: -1, highlights: [], highlightType: 'sorted', comps, swaps });

            return { trace, comps, swaps, error: null };
        } catch (e) {
            console.error("Compilation error: ", e);
            return { trace: [], comps: 0, swaps: 0, error: e.message };
        }
    }
};

window.Algorithms = Algorithms;
