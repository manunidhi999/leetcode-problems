/*
 * @lc app=leetcode id=405 lang=javascript
 *
 * [405] Convert a Number to Hexadecimal
 */

// @lc code=start
/**
 * @param {number} num
 * @return {string}
 */
var toHex = function(num) {
    if (num === 0) {
        return "0";
    }

    let hex = "0123456789abcdef";
    let result = "";

    while (num !== 0) {
        let remainder = num & 15;

        result = hex[remainder] + result;

        num = num >>> 4;
    }

    return result;
};
// @lc code=end

