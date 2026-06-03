/* ==========================================================================
   SortCraft — Visualizer Render Engine & Audio Synthesizer
   ========================================================================== */

// Shared Audio Engine
const AudioEngine = {
    ctx: null,
    isMuted: true,
    volume: 0.15, // Default volume (max gain 0.3)
    waveform: 'triangle', // Default waveform

    init: function() {
        if (this.ctx) return;
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContextClass();
        } catch (e) {
            console.error("Web Audio API not supported", e);
        }
    },

    playPitch: function(frequency, duration = 0.08) {
        if (this.isMuted || !this.ctx) return;
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }

        try {
            const osc = this.ctx.createOscillator();
            const gainNode = this.ctx.createGain();
            const filter = this.ctx.createBiquadFilter();

            osc.type = this.waveform;
            osc.frequency.setValueAtTime(frequency, this.ctx.currentTime);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(1000, this.ctx.currentTime);

            // Clean volume envelope using custom volume variable
            gainNode.gain.setValueAtTime(0.001, this.ctx.currentTime);
            gainNode.gain.linearRampToValueAtTime(this.volume, this.ctx.currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

            osc.connect(filter);
            filter.connect(gainNode);
            gainNode.connect(this.ctx.destination);

            osc.start();
            osc.stop(this.ctx.currentTime + duration + 0.02);
        } catch (e) {
            // Silently absorb audio buffer limits
        }
    }
};

class Visualizer {
    constructor(containerId, compsId, swapsId, timeId, viewportTitleId) {
        this.container = document.getElementById(containerId);
        this.compsEl = document.getElementById(compsId);
        this.swapsEl = document.getElementById(swapsId);
        this.timeEl = document.getElementById(timeId);
        this.titleEl = document.getElementById(viewportTitleId);

        this.array = [];
        this.trace = [];
        this.stepIndex = 0;
        this.isPlaying = false;
        
        // Loop controls
        this.timer = null;
        this.startTime = 0;
        this.elapsed = 0;
        this.algorithm = "";
        
        // Render properties (bars vs. tiles)
        this.visualType = "bars"; // bars, tiles
    }

    setArray(arr, algo, datasetType = 'numeric') {
        this.array = [...arr];
        this.algorithm = algo;
        this.stepIndex = 0;
        this.isPlaying = false;
        this.elapsed = 0;
        this.datasetType = datasetType;
        this.clearTimer();
        this.stopSmoothTimer();
        this.timeEl.textContent = "0.00s";

        if (window.Algorithms && window.Algorithms[algo]) {
            const result = window.Algorithms[algo](this.array);
            this.trace = result.trace;
        } else {
            this.trace = [{
                state: [...arr],
                line: 0,
                highlights: [],
                highlightType: 'none',
                comps: 0,
                swaps: 0
            }];
        }

        this.renderCurrentStep();
    }

    setVisualType(type) {
        this.visualType = type;
        this.renderCurrentStep();
    }

    renderCurrentStep(highlightCodeCallback) {
        if (this.trace.length === 0) return;
        const step = this.trace[this.stepIndex];

        this.container.innerHTML = "";

        // Helper to convert values to numeric representation for scaling and audio pitch
        const getNumericVal = (v) => typeof v === 'string' ? v.charCodeAt(0) : v;

        const numericState = step.state.map(v => getNumericVal(v));
        const maxVal = Math.max(...numericState, 1);
        const minVal = Math.min(...numericState, 0);
        const valRange = maxVal - minVal || 1;

        if (this.visualType === "tiles") {
            // 1. RENDER AS ALPHANUMERIC BLOCKS/TILES
            this.container.classList.add("string-mode");

            step.state.forEach((val, idx) => {
                const tile = document.createElement("div");
                tile.className = "value-tile";

                // Check if Alphabetic mode or actual string character
                const valNum = getNumericVal(val);
                const isLetter = (this.datasetType === 'alphabetic') || typeof val === 'string';
                tile.textContent = isLetter ? (typeof val === 'string' ? val : String.fromCharCode(valNum)) : val;

                // Color gradient effect based on character values
                const scalePct = ((valNum - minVal) / valRange) * 100;
                const hue = 95 - (scalePct / 100) * 63;
                const sat = 20 + (scalePct / 100) * 25;
                const light = 35 + (scalePct / 100) * 33; // Lightness bounds 35%-68% for high contrast
                tile.style.backgroundColor = `hsl(${hue}, ${sat}%, ${light}%)`;

                // Set highlight state classes
                if (step.highlights.includes(idx)) {
                    tile.className = `value-tile ${step.highlightType}`;
                    
                    if (this.isPlaying && step.highlightType !== 'none') {
                        const freq = 180 + (valNum / maxVal) * 670;
                        AudioEngine.playPitch(freq);
                    }
                } else if (step.highlightType === 'sorted') {
                    tile.classList.add('sorted');
                }

                this.container.appendChild(tile);
            });
        } 
        else {
            // 2. RENDER AS DYNAMIC BAR CHARTS
            this.container.classList.remove("string-mode");

            step.state.forEach((val, idx) => {
                const bar = document.createElement("div");
                bar.className = "sorting-bar";

                const valNum = getNumericVal(val);
                // Dynamic height percentage
                const pct = ((valNum - minVal) / valRange) * 80 + 15; // min 15% height
                bar.style.height = `${pct}%`;
                
                const scalePct = ((valNum - minVal) / valRange) * 100;
                const hue = 95 - (scalePct / 100) * 63;
                const sat = 20 + (scalePct / 100) * 25;
                const light = 35 + (scalePct / 100) * 33; // Lightness bounds 35%-68% for high contrast
                bar.style.backgroundColor = `hsl(${hue}, ${sat}%, ${light}%)`;

                // Set highlight state classes
                if (step.highlights.includes(idx)) {
                    bar.className = `sorting-bar ${step.highlightType}`;
                    
                    if (this.isPlaying && step.highlightType !== 'none') {
                        const freq = 180 + (valNum / maxVal) * 670;
                        AudioEngine.playPitch(freq);
                    }
                } else if (step.highlightType === 'sorted') {
                    bar.classList.add('sorted');
                }

                // Value overlay label at the top of the bar
                const label = document.createElement("span");
                label.className = "bar-value";
                
                const isLetter = (this.datasetType === 'alphabetic') || typeof val === 'string';
                label.textContent = isLetter ? (typeof val === 'string' ? val : String.fromCharCode(valNum)) : val;
                
                bar.appendChild(label);
                this.container.appendChild(bar);
            });
        }

        // Render helper array (Invisible Frequency Counter array) if present in the trace step
        let helperContainer = this.container.parentNode.querySelector(".helper-array-wrap");
        if (step.helperArray) {
            if (!helperContainer) {
                helperContainer = document.createElement("div");
                helperContainer.className = "helper-array-wrap";
                this.container.parentNode.appendChild(helperContainer);
            }
            helperContainer.innerHTML = "<h4>Frequency (Count) Array</h4>";
            const grid = document.createElement("div");
            grid.className = "helper-grid";
            
            step.helperArray.forEach((count, offset) => {
                const item = document.createElement("div");
                item.className = "helper-item";
                
                const labelVal = step.helperMin + offset;
                const isLetter = (this.datasetType === 'alphabetic') || typeof step.state[0] === 'string';
                const label = isLetter ? String.fromCharCode(labelVal) : labelVal;
                
                item.innerHTML = `
                    <span class="helper-key">${label}</span>
                    <span class="helper-val">${count}</span>
                `;
                grid.appendChild(item);
            });
            helperContainer.appendChild(grid);
        } else {
            if (helperContainer) {
                helperContainer.remove();
            }
        }

        // 3. Telemetry Readouts
        this.compsEl.textContent = step.comps;
        this.swapsEl.textContent = step.swaps;

        if (this.isPlaying && this.stepIndex > 0) {
            const currentDuration = Date.now() - this.startTime;
            this.timeEl.textContent = `${((this.elapsed + currentDuration) / 1000).toFixed(2)}s`;
        } else {
            this.timeEl.textContent = `${(this.elapsed / 1000).toFixed(2)}s`;
        }

        if (highlightCodeCallback) {
            highlightCodeCallback(step.line);
        }
    }

    stepForward(highlightCodeCallback) {
        if (this.stepIndex < this.trace.length - 1) {
            this.stepIndex++;
            this.elapsed += 10;
            this.renderCurrentStep(highlightCodeCallback);
            return true;
        }
        return false;
    }

    stepBackward(highlightCodeCallback) {
        if (this.stepIndex > 0) {
            this.stepIndex--;
            this.elapsed = Math.max(0, this.elapsed - 10);
            this.renderCurrentStep(highlightCodeCallback);
            return true;
        }
        return false;
    }

    play(speed, onStepCallback, onCompleteCallback, highlightCodeCallback) {
        if (this.isPlaying) return;
        this.isPlaying = true;
        this.startTime = Date.now();
        this.startSmoothTimer();

        const triggerNextStep = () => {
            if (this.stepIndex < this.trace.length - 1) {
                this.stepIndex++;
                this.renderCurrentStep(highlightCodeCallback);
                if (onStepCallback) onStepCallback();
                this.timer = setTimeout(triggerNextStep, speed);
            } else {
                this.pause();
                if (onCompleteCallback) onCompleteCallback();
            }
        };

        this.timer = setTimeout(triggerNextStep, speed);
    }

    pause() {
        if (!this.isPlaying) return;
        this.isPlaying = false;
        this.elapsed += Date.now() - this.startTime;
        this.stopSmoothTimer();
        this.clearTimer();
        this.timeEl.textContent = `${(this.elapsed / 1000).toFixed(2)}s`;
    }

    clearTimer() {
        if (this.timer) {
            clearTimeout(this.timer);
            this.timer = null;
        }
        this.stopSmoothTimer();
    }

    startSmoothTimer() {
        this.stopSmoothTimer();
        const update = () => {
            if (!this.isPlaying) return;
            const currentDuration = Date.now() - this.startTime;
            const totalMs = this.elapsed + currentDuration;
            this.timeEl.textContent = `${(totalMs / 1000).toFixed(2)}s`;
            this.timerAnimationFrame = requestAnimationFrame(update);
        };
        this.timerAnimationFrame = requestAnimationFrame(update);
    }

    stopSmoothTimer() {
        if (this.timerAnimationFrame) {
            cancelAnimationFrame(this.timerAnimationFrame);
            this.timerAnimationFrame = null;
        }
    }

    isComplete() {
        return this.stepIndex >= this.trace.length - 1;
    }
}

window.AudioEngine = AudioEngine;
window.Visualizer = Visualizer;
