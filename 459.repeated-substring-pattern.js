/*
 * @lc app=leetcode id=459 lang=javascript
 *
 * [459] Repeated Substring Pattern
 */

// @lc code=start
/**
 * @param {string} s
 * @return {boolean}
 */
var repeatedSubstringPattern = function(s) {
    let doubled = s + s;

    let result = doubled.slice(1, -1);

    return result.includes(s);
};
// @lc code=end

