/*
 * @lc app=leetcode id=482 lang=javascript
 *
 * [482] License Key Formatting
 */

// @lc code=start
/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */

var licenseKeyFormatting = function(s, k) {
    let str = s.replace(/-/g, "").toUpperCase();
    let result = [];

    for (let i = str.length; i > 0; i -= k) {
        let start = Math.max(0, i - k);
        result.push(str.slice(start, i));
    }

    return result.reverse().join("-");
};

// @lc code=end

