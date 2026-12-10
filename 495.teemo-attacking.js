/*
 * @lc app=leetcode id=495 lang=javascript
 *
 * [495] Teemo Attacking
 */

// @lc code=start
/**
 * @param {number[]} timeSeries
 * @param {number} duration
 * @return {number}
 */
var findPoisonedDuration = function(timeSeries, duration) {
    let total = 0;

    for (let i = 0; i < timeSeries.length - 1; i++) {
         let diff = timeSeries[i + 1] - timeSeries[i];

        total += Math.min(diff, duration);
    }

    total += duration;


    return total;
};
// @lc code=end

