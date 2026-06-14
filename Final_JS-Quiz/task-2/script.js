
function findLongestSubstring(str) {
    let start = 0;
    let maxLength = 0;
    const seen = {};

    for (let end = 0; end < str.length; end++) {
        const char = str[end];

        if (seen[char] !== undefined && seen[char] >= start) {
            start = seen[char] + 1;
        }

        seen[char] = end;

        maxLength = Math.max(maxLength, end - start + 1);
    }

    return maxLength;
}

console.log(findLongestSubstring("abcabcbb"));
console.log(findLongestSubstring("bbbbb"));
console.log(findLongestSubstring("pwwkew"));
console.log(findLongestSubstring(""));        
