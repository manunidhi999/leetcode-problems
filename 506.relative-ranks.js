/*
 * @lc app=leetcode id=506 lang=javascript
 *
 * [506] Relative Ranks
 */

// @lc code=start
/**
 * @param {number[]} score
 * @return {string[]}
 */
var findRelativeRanks = function(score) {
    let sorted = [...score].sort((a, b) => b - a);
    let result = [];

    for (let i = 0; i < score.length; i++) {
        let rank = sorted.indexOf(score[i]);

        if (rank === 0) {
            result.push("Gold Medal");
        }else if (rank === 1) {
            result.push("Silver Medal");
        }else if (rank === 2) {
            result.push("Bronze Medal");
        }else {
            result.push(String(rank + 1));
        }
    }
    return result;
};
// @lc code=end

