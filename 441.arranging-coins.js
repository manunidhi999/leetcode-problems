/*
 * @lc app=leetcode id=441 lang=javascript
 *
 * [441] Arranging Coins
 */

// @lc code=start
/**
 * @param {number} n
 * @return {number}
 */
var arrangeCoins = function(n) {
    let rows = 0;

    while (n >= rows + 1) {
        rows ++;
        n -= rows;
    }

    return rows;
};
// @lc code=end

