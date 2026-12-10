/*
 * @lc app=leetcode id=492 lang=javascript
 *
 * [492] Construct the Rectangle
 */

// @lc code=start
/**
 * @param {number} area
 * @return {number[]}
 */
var constructRectangle = function(area) {
    let w = Math.floor(Math.sqrt(area));

    while (area % w !== 0) {
        w--;
    }

    let l = area / w;

    return [l, w];
};

// @lc code=end

