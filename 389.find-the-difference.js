/*
 * @lc app=leetcode id=389 lang=javascript
 *
 * [389] Find the Difference
 */

// @lc code=start
/**
 * @param {string} s
 * @param {string} t
 * @return {character}
 */

var findTheDifference = function(s, t) {
    let count = new Array(26).fill(0);

    for (let char of s) {
        let index = char.charCodeAt(0) - 97;
        count[index]++;
    }

    for (let char of t) {
        let index = char.charCodeAt(0) - 97;
        count[index]--;

        if (count[index] < 0) {
            return char;
        }
    }
};

// @lc code=end

