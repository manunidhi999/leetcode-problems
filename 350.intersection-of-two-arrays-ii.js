/*
 * @lc app=leetcode id=350 lang=javascript
 *
 * [350] Intersection of Two Arrays II
 */

// @lc code=start
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersect = function(nums1, nums2) {
   let map = new Map();
   let result = [];

   for (let num of nums1) {
    if (map.has(num)) {
        map.set(num, map.get(num) + 1);
    }else {
        map.set(num,1);
    }
   } 

   for (let num of nums2) {
    if(map.has(num) && map.get(num) > 0 ) {
        result.push(num);
        map.set(num, map.get(num) - 1);
    }
   }
   return result;
};
// @lc code=end

