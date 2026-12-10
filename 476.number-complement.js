/*
 * @lc app=leetcode id=476 lang=javascript
 *
 * [476] Number Complement
 */

// @lc code=start
/**
 * @param {number} num
 * @return {number}
 */

var findComplement = function(num) {
    let binary = num.toString(2);
    let complement = "";

    for (let i = 0; i < binary.length; i++) {
        if (binary[i] === "0") {
            complement += "1";
        } else {
            complement += "0";
        }
    }

    return parseInt(complement, 2);
};

// @lc code=end

