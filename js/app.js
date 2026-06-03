/* ==========================================================================
   SortCraft — App Coordinator & User Interface State
   ========================================================================== */

const App = {
    // Current Global Configurations
    mode: 'single', // single, race, studio
    primaryAlgo: 'bubble',
    secondaryAlgo: 'quick',
    arraySize: 25,
    speed: 300,
    arrayType: 'random',
    datasetType: 'numeric',
    sharedArray: [],

    // Visualizer Twin instances
    vizPrimary: null,
    vizSecondary: null,

    // Explanations placeholder
    educationDb: null,

    // 1. App Initialization
    init: function() {
        this.cacheDOM();

        // Load configs from DOM values
        this.datasetType = this.selectDatasetType ? this.selectDatasetType.value : 'numeric';
        const visualType = this.selectVisualType ? this.selectVisualType.value : 'tiles';

        this.educationDb = window.Algorithms.metadata;

        // Build code snippets dynamically from metadata if not present
        if (!window.Algorithms.codeSnippets) {
            window.Algorithms.codeSnippets = {};
            for (const key in window.Algorithms.metadata) {
                window.Algorithms.codeSnippets[key] = window.Algorithms.metadata[key].js.split('\n');
            }
        }

        // Define studio templates if not present
        if (!window.Algorithms.studioTemplates) {
            window.Algorithms.studioTemplates = {
                js: `// Write your custom sorting algorithm in JavaScript here!
// Use the API helper functions on the right.

let n = size();
for (let i = 0; i < n - 1; i++) {
  for (let j = 0; j < n - i - 1; j++) {
    // compare(j, j+1) checks if elements need swapping
    if (compare(j, j + 1)) {
      // swap(j, j+1) swaps their positions
      swap(j, j + 1);
    }
  }
}`,
                python: `# Write your custom sorting algorithm in Python here!
# You can use standard array syntax (arr[i]) or APIs (compare(i,j), swap(i,j)).

def custom_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]`,
                cpp: `// Write your custom sorting algorithm in C++ here!
// You can use standard array syntax (arr[i]) or APIs (compare(i,j), swap(i,j)).

void customSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}`,
                java: `// Write your custom sorting algorithm in Java here!
// You can use standard array syntax (arr[i]) or APIs (compare(i,j), swap(i,j)).

public static void customSort(int[] arr) {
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
            };
        }

        // Instantiate Visualizer twins
        this.vizPrimary = new window.Visualizer(
            "bars-container-primary",
            "tel-comps-primary",
            "tel-swaps-primary",
            "tel-time-primary",
            "label-viewport-title-primary"
        );
        this.vizPrimary.setVisualType(visualType);

        this.vizSecondary = new window.Visualizer(
            "bars-container-secondary",
            "tel-comps-secondary",
            "tel-swaps-secondary",
            "tel-time-secondary",
            "label-viewport-title-secondary"
        );
        this.vizSecondary.setVisualType(visualType);

        this.bindEvents();

        // Speed and progress fill initialization
        this.updateSpeedFromSlider();
        this.updateSliderBackground(this.sliderSpeed);
        this.updateSliderBackground(this.sliderArraySize);
        if (this.sliderVolume) this.updateSliderBackground(this.sliderVolume);

        // Generate and seed initial list
        this.generateAndSyncArrays();
        this.updateDetailsPanel(this.primaryAlgo);

        console.log("SortCraft visualizer coordination system running.");
    },

    // 2. Cache DOM selectors
    cacheDOM: function() {
        this.btnModeSingle = document.getElementById("btn-mode-single");
        this.btnModeRace = document.getElementById("btn-mode-race");
        this.btnModeStudio = document.getElementById("btn-mode-studio");
        
        this.selectAlgoPrimary = document.getElementById("select-algo-primary");
        this.selectAlgoSecondary = document.getElementById("select-algo-secondary");
        this.raceAlgoSecondaryWrap = document.getElementById("race-algo-secondary-wrap");
        this.algoSelectionGroup = document.getElementById("algo-selection-group");
        
        this.sliderArraySize = document.getElementById("slider-array-size");
        this.labelArraySize = document.getElementById("label-array-size");
        
        this.sliderSpeed = document.getElementById("slider-speed");
        this.labelSpeed = document.getElementById("label-speed");

        this.sliderVolume = document.getElementById("slider-volume");
        this.labelVolume = document.getElementById("label-volume");
        this.selectWaveform = document.getElementById("select-waveform");
        
        this.selectArrayType = document.getElementById("select-array-type");
        this.selectVisualType = document.getElementById("select-visual-type");
        this.selectDatasetType = document.getElementById("select-dataset-type");
        this.inputCustomArray = document.getElementById("input-custom-array");
        this.btnApplyCustom = document.getElementById("btn-apply-custom");
        
        this.btnAudioToggle = document.getElementById("btn-audio-toggle");
        
        this.btnGenerate = document.getElementById("btn-action-generate");
        this.btnSort = document.getElementById("btn-action-sort");
        this.btnPause = document.getElementById("btn-action-pause");
        this.btnStepBack = document.getElementById("btn-action-step-back");
        this.btnStepForward = document.getElementById("btn-action-step-forward");
        
        this.viewportSecondary = document.getElementById("viewport-secondary");
        this.arenaContainer = document.getElementById("arena-container");
        
        // Dynamic Panels
        this.cardTracer = document.getElementById("card-tracer");
        this.cardComplexity = document.getElementById("card-complexity");
        this.cardStudioEditor = document.getElementById("card-studio-editor");
        this.cardStudioGuide = document.getElementById("card-studio-guide");
        
        this.selectStudioLang = document.getElementById("select-studio-lang");
        this.btnStudioRun = document.getElementById("btn-studio-run");
        this.studioEditor = document.getElementById("studio-editor");
        this.studioConsoleOutput = document.getElementById("studio-console-output");
        this.codeTracerPre = document.getElementById("code-tracer-pre");
        
        this.statusDisplay = document.getElementById("status-display");
    },

    // 3. Setup event listeners
    bindEvents: function() {
        // Switch Visualizer Mode
        this.btnModeSingle.addEventListener("click", () => this.setMode('single'));
        this.btnModeRace.addEventListener("click", () => this.setMode('race'));
        this.btnModeStudio.addEventListener("click", () => this.setMode('studio'));

        // Switch Algorithms
        this.selectAlgoPrimary.addEventListener("change", () => {
            this.primaryAlgo = this.selectAlgoPrimary.value;
            this.updateDetailsPanel(this.primaryAlgo);
            this.resetState();
        });
        this.selectAlgoSecondary.addEventListener("change", () => {
            this.secondaryAlgo = this.selectAlgoSecondary.value;
            this.resetState();
        });

        // Sliders config
        this.sliderArraySize.addEventListener("input", () => {
            this.arraySize = parseInt(this.sliderArraySize.value);
            this.labelArraySize.textContent = this.arraySize;
            this.updateSliderBackground(this.sliderArraySize);
            this.generateAndSyncArrays();
        });

        this.sliderSpeed.addEventListener("input", () => {
            this.updateSpeedFromSlider();
            this.updateSliderBackground(this.sliderSpeed);
            
            // Adjust speed dynamically during active playback loops
            if (this.vizPrimary.isPlaying) {
                this.pausePlayback();
                this.startPlayback();
            }
        });

        if (this.sliderVolume) {
            this.sliderVolume.addEventListener("input", () => {
                const volVal = parseInt(this.sliderVolume.value);
                this.labelVolume.textContent = volVal + "%";
                window.AudioEngine.volume = (volVal / 100) * 0.3; // map 0-100% to gain 0-0.3
                this.updateSliderBackground(this.sliderVolume);
            });
        }

        if (this.selectWaveform) {
            this.selectWaveform.addEventListener("change", () => {
                window.AudioEngine.waveform = this.selectWaveform.value;
            });
        }

        // Array Setup
        this.selectArrayType.addEventListener("change", () => {
            this.arrayType = this.selectArrayType.value;
            this.generateAndSyncArrays();
        });

        this.selectVisualType.addEventListener("change", () => {
            const visualType = this.selectVisualType.value;
            this.vizPrimary.setVisualType(visualType);
            if (this.mode === 'race') {
                this.vizSecondary.setVisualType(visualType);
            }
        });

        this.selectDatasetType.addEventListener("change", () => {
            this.datasetType = this.selectDatasetType.value;
            this.generateAndSyncArrays();
        });

        this.btnApplyCustom.addEventListener("click", () => this.loadCustomArray());

        // Audio controls
        this.btnAudioToggle.addEventListener("click", () => this.toggleAudio());

        // Action controllers
        this.btnGenerate.addEventListener("click", () => this.generateAndSyncArrays());

        // Single Play / Pause Toggle button
        this.btnSort.addEventListener("click", () => {
            if (this.vizPrimary.isPlaying || (this.mode === 'race' && this.vizSecondary.isPlaying)) {
                this.pausePlayback();
            } else {
                this.startPlayback();
            }
        });

        this.btnStepBack.addEventListener("click", () => this.stepBackwardPlayback());
        this.btnStepForward.addEventListener("click", () => this.stepForwardPlayback());

        // Code Studio events
        this.selectStudioLang.addEventListener("change", () => this.loadStudioTemplate());
        this.btnStudioRun.addEventListener("click", () => this.compileAndRunCustomCode());
    },

    // 4. Mode management
    setMode: function(targetMode) {
        if (this.mode === targetMode) return;
        this.mode = targetMode;

        // Toggle button states
        this.btnModeSingle.classList.remove("active");
        this.btnModeRace.classList.remove("active");
        this.btnModeStudio.classList.remove("active");

        // Swap Viewports and side details panels
        if (targetMode === 'single') {
            this.btnModeSingle.classList.add("active");
            this.raceAlgoSecondaryWrap.classList.add("hidden");
            this.viewportSecondary.classList.add("hidden");
            this.algoSelectionGroup.classList.remove("hidden");
            this.arenaContainer.classList.remove("race");
            
            this.cardTracer.classList.remove("hidden");
            this.cardComplexity.classList.remove("hidden");
            this.cardStudioEditor.classList.add("hidden");
            this.cardStudioGuide.classList.add("hidden");

            document.getElementById("view-title").textContent = "Sorting Visualizer";
            this.log("Single View active. Tracing " + this.educationDb[this.primaryAlgo].name);
        } 
        else if (targetMode === 'race') {
            this.btnModeRace.classList.add("active");
            this.raceAlgoSecondaryWrap.classList.remove("hidden");
            this.viewportSecondary.classList.remove("hidden");
            this.algoSelectionGroup.classList.remove("hidden");
            this.arenaContainer.classList.add("race");
            
            this.cardTracer.classList.remove("hidden");
            this.cardComplexity.classList.remove("hidden");
            this.cardStudioEditor.classList.add("hidden");
            this.cardStudioGuide.classList.add("hidden");

            document.getElementById("view-title").textContent = "Algorithmic Race Mode";
            this.log("Race Mode active. Comparative side-by-side viewports enabled.");
        } 
        else if (targetMode === 'studio') {
            this.btnModeStudio.classList.add("active");
            this.raceAlgoSecondaryWrap.classList.add("hidden");
            this.viewportSecondary.classList.add("hidden");
            this.algoSelectionGroup.classList.add("hidden"); // Hide default select
            this.arenaContainer.classList.remove("race");

            this.cardTracer.classList.add("hidden");
            this.cardComplexity.classList.add("hidden");
            this.cardStudioEditor.classList.remove("hidden");
            this.cardStudioGuide.classList.remove("hidden");

            document.getElementById("view-title").textContent = "Code Studio IDE";
            this.selectStudioLang.value = "js";
            this.loadStudioTemplate();
            this.log("Code Studio active. Write your custom JavaScript code to execute.");
        }

        this.resetState();
    },

    // 5. Array generators
    generateAndSyncArrays: function() {
        this.pausePlayback();
        this.btnSort.disabled = false;
        
        let size = this.arraySize;
        let type = this.arrayType;
        let arr = [];

        if (this.datasetType === 'alphabetic') {
            // Alphabetic values (A-Z, ASCII 65-90)
            if (type === 'random') {
                for (let i = 0; i < size; i++) {
                    arr.push(Math.floor(Math.random() * 26) + 65);
                }
            } else if (type === 'reversed') {
                for (let i = size; i > 0; i--) {
                    arr.push(Math.round((i / size) * 25) + 65);
                }
            } else if (type === 'nearly-sorted') {
                for (let i = 0; i < size; i++) {
                    arr.push(Math.round(((i + 1) / size) * 25) + 65);
                }
                const swapCount = Math.max(1, Math.floor(size * 0.08));
                for (let s = 0; s < swapCount; s++) {
                    const idx1 = Math.floor(Math.random() * (size - 2));
                    const idx2 = idx1 + 1 + Math.floor(Math.random() * 2);
                    if (idx2 < size) {
                        let tmp = arr[idx1];
                        arr[idx1] = arr[idx2];
                        arr[idx2] = tmp;
                    }
                }
            } else if (type === 'few-unique') {
                const uniqueValues = [65, 72, 80, 90]; // A, H, P, Z
                for (let i = 0; i < size; i++) {
                    arr.push(uniqueValues[Math.floor(Math.random() * uniqueValues.length)]);
                }
            }
        } else {
            // Numeric values (10 to 99)
            if (type === 'random') {
                for (let i = 0; i < size; i++) {
                    arr.push(Math.floor(Math.random() * 90) + 10);
                }
            } else if (type === 'reversed') {
                for (let i = size; i > 0; i--) {
                    arr.push(Math.round((i / size) * 85) + 12);
                }
            } else if (type === 'nearly-sorted') {
                for (let i = 0; i < size; i++) {
                    arr.push(Math.round(((i + 1) / size) * 85) + 12);
                }
                const swapCount = Math.max(1, Math.floor(size * 0.08));
                for (let s = 0; s < swapCount; s++) {
                    const idx1 = Math.floor(Math.random() * (size - 2));
                    const idx2 = idx1 + 1 + Math.floor(Math.random() * 2);
                    if (idx2 < size) {
                        let tmp = arr[idx1];
                        arr[idx1] = arr[idx2];
                        arr[idx2] = tmp;
                    }
                }
            } else if (type === 'few-unique') {
                const uniqueValues = [25, 48, 72, 95];
                for (let i = 0; i < size; i++) {
                    arr.push(uniqueValues[Math.floor(Math.random() * uniqueValues.length)]);
                }
            }
        }

        this.sharedArray = arr;
        this.syncVisualizers();
    },

    loadCustomArray: function() {
        const text = this.inputCustomArray.value.trim();
        if (!text) {
            this.log("Warning: Custom values field empty.");
            return;
        }

        let parsed = [];
        let isCustomString = false;

        if (text.includes(",") || /^\d+(\s*,\s*\d+)*$/.test(text)) {
            parsed = text.split(",")
                .map(num => parseInt(num.trim()))
                .filter(num => !isNaN(num) && num > 0);
        } else {
            // Text word
            isCustomString = true;
            parsed = text.toUpperCase().split("").map(char => char.charCodeAt(0));
        }

        if (parsed.length < 3 && isCustomString) {
            this.log("Error: Text length must be >= 3 characters.");
            this.clearStudioConsole("Error: Custom array load failed.");
            return;
        }
        if (parsed.length < 4 && !isCustomString) {
            this.log("Error: Minimum numbers list is 4 elements.");
            this.clearStudioConsole("Error: Custom array load failed.");
            return;
        }

        if (parsed.length > 50) {
            this.log("Error: Maximum tile capacity is 50 elements.");
            this.clearStudioConsole("Error: Custom array load failed.");
            return;
        }

        this.pausePlayback();
        this.btnSort.disabled = false;
        
        this.sharedArray = parsed;
        this.sliderArraySize.value = parsed.length;
        this.labelArraySize.textContent = parsed.length;
        this.arraySize = parsed.length;

        this.syncVisualizers();
        this.log(`Loaded custom array of size ${parsed.length}.`);
    },

    syncVisualizers: function() {
        this.vizPrimary.setArray(this.sharedArray, this.primaryAlgo, this.datasetType);
        document.getElementById("label-viewport-title-primary").textContent = this.educationDb[this.primaryAlgo].name;

        if (this.mode === 'race') {
            this.vizSecondary.setArray(this.sharedArray, this.secondaryAlgo, this.datasetType);
            document.getElementById("label-viewport-title-secondary").textContent = this.educationDb[this.secondaryAlgo].name;
        }

        if (this.mode === 'studio') {
            this.compileAndRunCustomCode();
        } else {
            this.highlightCodeLine(-1);
        }

        // Reset Sort button text and glow whenever arrays are synchronized / regenerated
        this.btnSort.innerHTML = `
            <span class="btn-icon">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
            </span>
            Sort Array
        `;
        this.btnSort.className = "btn-action accent"; // Reset class to default accent color
        this.btnSort.disabled = false;
        this.updateStepButtonsState();
    },

    resetState: function() {
        this.pausePlayback();
        this.syncVisualizers();
    },

    // 6. Audio mute/unmute
    toggleAudio: function() {
        window.AudioEngine.init();

        const isMuted = !window.AudioEngine.isMuted;
        window.AudioEngine.isMuted = isMuted;

        const textEl = document.getElementById("audio-text");
        const iconWrap = this.btnAudioToggle.querySelector(".audio-icon-wrap");

        if (isMuted) {
            textEl.textContent = "Audio Off";
            if (iconWrap) {
                iconWrap.innerHTML = `
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                        <line x1="23" y1="9" x2="17" y2="15"></line>
                        <line x1="17" y1="9" x2="23" y2="15"></line>
                    </svg>
                `;
            }
            this.btnAudioToggle.className = "btn-mute muted";
        } else {
            textEl.textContent = "Audio Active";
            if (iconWrap) {
                iconWrap.innerHTML = `
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                    </svg>
                `;
            }
            this.btnAudioToggle.className = "btn-mute active";
            // Play verified pitch chime sweep on activation
            window.AudioEngine.playPitch(440, 0.1);
            setTimeout(() => {
                window.AudioEngine.playPitch(880, 0.15);
            }, 100);
            this.log("Synthesizer turned active.");
        }
    },

    // 7. Interactive sorting execution loops
    startPlayback: function() {
        if (this.vizPrimary.isComplete() && (this.mode !== 'race' || this.vizSecondary.isComplete())) {
            this.generateAndSyncArrays();
        }

        // Toggle Sort button to Pause during active play
        this.btnSort.innerHTML = `
            <span class="btn-icon">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                    <rect x="6" y="4" width="4" height="16"></rect>
                    <rect x="14" y="4" width="4" height="16"></rect>
                </svg>
            </span>
            Pause Sort
        `;
        this.btnSort.className = "btn-action warning"; // Forest warning style during run
        this.btnSort.classList.remove("resume-glow");

        this.btnSort.disabled = false; // Stay active to allow pause toggle
        if (this.btnPause) this.btnPause.disabled = false;
        this.btnStepBack.disabled = true;
        this.btnStepForward.disabled = true;

        this.log("Sorting execution loop started.");

        const codeTraceCb = (lineIdx) => {
            if (this.mode === 'single') {
                this.highlightCodeLine(lineIdx);
            }
        };

        this.vizPrimary.play(
            this.speed,
            null,
            () => this.checkCompleteState(),
            codeTraceCb
        );

        if (this.mode === 'race') {
            this.vizSecondary.play(
                this.speed,
                null,
                () => this.checkCompleteState(),
                null
            );
        }
    },

    pausePlayback: function() {
        const wasPlaying = this.vizPrimary.isPlaying || (this.mode === 'race' && this.vizSecondary.isPlaying);

        this.vizPrimary.pause();
        this.vizSecondary.pause();

        // Transform Sort button to resume-glow when paused
        this.btnSort.innerHTML = `
            <span class="btn-icon">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
            </span>
            Resume Sort
        `;
        this.btnSort.className = "btn-action accent resume-glow";

        this.btnSort.disabled = false;
        if (this.btnPause) this.btnPause.disabled = true;
        this.updateStepButtonsState();

        if (wasPlaying) {
            this.log("Sorting execution loop paused.");
        }
    },

    updateStepButtonsState: function() {
        if (this.vizPrimary.isPlaying || (this.mode === 'race' && this.vizSecondary.isPlaying)) {
            this.btnStepBack.disabled = true;
            this.btnStepForward.disabled = true;
            return;
        }

        const canStepBack = this.vizPrimary.stepIndex > 0 || (this.mode === 'race' && this.vizSecondary.stepIndex > 0);
        const canStepForward = !this.vizPrimary.isComplete() || (this.mode === 'race' && !this.vizSecondary.isComplete());

        this.btnStepBack.disabled = !canStepBack;
        this.btnStepForward.disabled = !canStepForward;
    },

    stepForwardPlayback: function() {
        const codeTraceCb = (lineIdx) => {
            if (this.mode === 'single') {
                this.highlightCodeLine(lineIdx);
            }
        };

        const active1 = this.vizPrimary.stepForward(codeTraceCb);
        let active2 = false;

        if (this.mode === 'race') {
            active2 = this.vizSecondary.stepForward(null);
        }

        this.updateStepButtonsState();

        if (!active1 && (!active2 || this.mode !== 'race')) {
            this.pausePlayback();
            this.log("Sorting execution trace finished.");
        }
    },

    stepBackwardPlayback: function() {
        const codeTraceCb = (lineIdx) => {
            if (this.mode === 'single') {
                this.highlightCodeLine(lineIdx);
            }
        };

        const active1 = this.vizPrimary.stepBackward(codeTraceCb);
        let active2 = false;

        if (this.mode === 'race') {
            active2 = this.vizSecondary.stepBackward(null);
        }

        this.updateStepButtonsState();

        if (active1 || active2) {
            this.btnSort.disabled = false;
        }
    },

    checkCompleteState: function() {
        const primaryDone = this.vizPrimary.isComplete();
        const secondaryDone = this.mode !== 'race' || this.vizSecondary.isComplete();

        if (primaryDone && secondaryDone) {
            if (this.btnPause) this.btnPause.disabled = true;
            this.btnSort.disabled = false;

            // Reset sort button back to default
            this.btnSort.innerHTML = `
                <span class="btn-icon">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                </span>
                Sort Array
            `;
            this.btnSort.className = "btn-action accent";
            this.btnSort.classList.remove("resume-glow");

            this.updateStepButtonsState();

            const time1 = document.getElementById("tel-time-primary").textContent;
            const comps1 = document.getElementById("tel-comps-primary").textContent;

            if (this.mode === 'single') {
                this.log(`Finished sorting array in ${time1} with ${comps1} comparisons.`);
            } else if (this.mode === 'race') {
                const time2 = document.getElementById("tel-time-secondary").textContent;
                const winner = parseInt(time1) < parseInt(time2) 
                    ? this.educationDb[this.primaryAlgo].name 
                    : this.educationDb[this.secondaryAlgo].name;
                this.log(`Race done. Winner: ${winner}. Primary: ${time1} vs. Secondary: ${time2}.`);
            } else {
                this.log(`Custom code visualization finished in ${time1} with ${comps1} comparisons.`);
            }
        }
    },

    // 8. Visual updates (Code tracer rendering)
    updateDetailsPanel: function(algo) {
        const data = this.educationDb[algo];

        document.getElementById("info-algo-name").textContent = data.name;
        document.getElementById("info-best-case").textContent = data.best;
        document.getElementById("info-avg-case").textContent = data.avg;
        document.getElementById("info-worst-case").textContent = data.worst;
        document.getElementById("info-space-complexity").textContent = data.space;
        document.getElementById("info-algo-working").textContent = data.working;
        document.getElementById("info-algo-uses").textContent = data.uses;

        const codeLines = window.Algorithms.codeSnippets[algo];
        this.codeTracerPre.innerHTML = "";

        codeLines.forEach((line, idx) => {
            const row = document.createElement("span");
            row.className = "code-line";
            row.id = `code-line-${idx}`;
            row.innerHTML = this.highlightSyntax(line);
            this.codeTracerPre.appendChild(row);
            this.codeTracerPre.appendChild(document.createTextNode("\n"));
        });
    },

    highlightCodeLine: function(lineIdx) {
        const activeLines = this.codeTracerPre.querySelectorAll(".code-line");
        activeLines.forEach(line => line.classList.remove("active"));

        if (lineIdx >= 0) {
            const targetLine = document.getElementById(`code-line-${lineIdx}`);
            if (targetLine) {
                targetLine.classList.add("active");
                targetLine.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
    },

    // 9. Code Studio handlers
    loadStudioTemplate: function() {
        const lang = this.selectStudioLang.value;
        const template = window.Algorithms.studioTemplates[lang];
        this.studioEditor.value = template;

        const banner = document.getElementById("editor-readonly-banner");

        // All languages are now fully writable and compilable dynamically
        this.studioEditor.readOnly = false;
        this.btnStudioRun.disabled = false;
        this.studioEditor.style.opacity = "1.0";
        if (banner) banner.classList.add("hidden");

        const langText = this.selectStudioLang.options[this.selectStudioLang.selectedIndex].text;
        this.log(`Custom ${langText} compilation IDE active.`);
    },

    compileAndRunCustomCode: function() {
        if (this.mode !== 'studio') return;

        const code = this.studioEditor.value;
        const result = window.Algorithms.customRun(this.sharedArray, code, this.selectStudioLang.value);
        
        const consoleLog = this.studioConsoleOutput;
        consoleLog.className = "console-line"; // Reset classes

        if (result.error) {
            consoleLog.classList.add("error");
            consoleLog.textContent = `[Runtime Error]: ${result.error}`;
            
            this.vizPrimary.trace = [{
                state: [...this.sharedArray],
                line: -1,
                highlights: [],
                highlightType: 'none',
                comps: 0,
                swaps: 0
            }];
            this.vizPrimary.stepIndex = 0;
            this.vizPrimary.renderCurrentStep();
            this.btnSort.disabled = true;

            this.log(`Error: Custom compilation failed: ${result.error}`);
            
            if (window.App && window.App.vizPrimary && window.App.vizPrimary.isPlaying) {
                this.pausePlayback();
            }
            window.App.vizPrimary.clearTimer();
        } else {
            consoleLog.classList.add("success");
            consoleLog.textContent = `[Success]: Compiled. registered ${result.trace.length} steps (Comps: ${result.comps}, Swaps: ${result.swaps}).`;
            
            this.vizPrimary.trace = result.trace;
            this.vizPrimary.stepIndex = 0;
            this.vizPrimary.elapsed = 0;
            this.vizPrimary.clearTimer();
            this.vizPrimary.renderCurrentStep();
            
            this.btnSort.disabled = false;
            document.getElementById("label-viewport-title-primary").textContent = "💻 Custom User Sort";
            this.log("Success: Custom code loaded. Click 'Sort' to begin.");
        }
    },

    log: function(msg) {
        this.statusDisplay.textContent = msg;
        this.statusDisplay.className = "status-text"; // Reset default status panel typography

        if (msg.startsWith("Error")) {
            this.statusDisplay.classList.add("error-text-flash");
        } else if (msg.startsWith("Warning")) {
            this.statusDisplay.classList.add("warning-text-flash");
        } else if (msg.startsWith("Success") || msg.includes("ready") || msg.includes("loaded")) {
            this.statusDisplay.classList.add("success-text-flash");
        }
    },

    updateSpeedFromSlider: function() {
        const val = parseInt(this.sliderSpeed.value);
        this.speed = Math.round(3000 / val);
        let labelText = "";
        if (val <= 3) {
            labelText = `Slow (${(this.speed / 1000).toFixed(1)}s)`;
        } else if (val <= 8) {
            labelText = `Medium-Slow (${this.speed}ms)`;
        } else if (val <= 25) {
            labelText = `Normal (${this.speed}ms)`;
        } else if (val <= 100) {
            labelText = `Fast (${this.speed}ms)`;
        } else {
            labelText = `Fastest (${this.speed}ms)`;
        }
        this.labelSpeed.textContent = labelText;
    },

    updateSliderBackground: function(slider) {
        if (!slider) return;
        const min = slider.min ? parseFloat(slider.min) : 0;
        const max = slider.max ? parseFloat(slider.max) : 100;
        const val = parseFloat(slider.value);
        const percentage = ((val - min) / (max - min)) * 100;
        slider.style.background = `linear-gradient(to right, var(--accent-copper) 0%, var(--accent-copper) ${percentage}%, var(--bg-darker) ${percentage}%, var(--bg-darker) 100%)`;
    },

    clearStudioConsole: function(msg = "") {
        if (this.mode === 'studio') {
            this.studioConsoleOutput.className = "console-line";
            this.studioConsoleOutput.textContent = msg || "Console ready. Awaiting valid array and compilation.";
        }
    },

    highlightSyntax: function(lineText) {
        const keywords = ['function', 'let', 'for', 'if', 'return', 'def', 'while', 'void', 'int', 'public', 'static', 'class'];
        let highlighted = lineText
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

        keywords.forEach(kw => {
            const regex = new RegExp(`\\b${kw}\\b`, 'g');
            highlighted = highlighted.replace(regex, `<span class="code-keyword">${kw}</span>`);
        });

        highlighted = highlighted.replace(/\b(compare|swap|size|get|set|heapify|partition|merge)\b/g, `<span class="code-api">$1</span>`);
        highlighted = highlighted.replace(/\b(\d+)\b/g, `<span class="code-number">$1</span>`);
        highlighted = highlighted.replace(/(\/\/.*)/g, `<span class="code-comment">$1</span>`);

        return highlighted;
    }
};

// Start execution
window.addEventListener("DOMContentLoaded", () => {
    App.init();
    window.App = App;
});
