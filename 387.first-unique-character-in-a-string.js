/*
 * @lc app=leetcode id=387 lang=javascript
 *
 * [387] First Unique Character in a String
 */

// @lc code=start
/**
 * @param {string} s
 * @return {number}
 */

var firstUniqChar = function(s) {
    let count = new Array(26).fill(0);

    for (let char of s) {
        let index = char.charCodeAt(0) - 97;
        count[index]++;
    }

    for (let i = 0; i < s.length; i++) {
        let index = s.charCodeAt(i) - 97;

        if (count[index] === 1) {
            return i;
        }
    }

    return -1;
};

// @lc code=end

