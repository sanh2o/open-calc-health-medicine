export function hoursForWords(words, wpm) { return Math.max(0, words) / (Math.max(1, wpm) * 60); }
export function speedupVsThumb(wpm, thumbWpm = 36) { return Math.max(0, wpm) / Math.max(1, thumbWpm); }
