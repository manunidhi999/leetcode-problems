/*
 * @lc app=leetcode id=496 lang=javascript
 *
 * [496] Next Greater Element I
 */

// @lc code=start
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var nextGreaterElement = function(nums1, nums2) {
    let result = [];

    for (let i = 0; i < nums1.length; i++) {
        let index = nums2.indexOf(nums1[i]);
        let greater = -1;

        for (let j = index + 1; j < nums2.length; j++) {
            if (nums2[j] > nums1[i]) {
                greater = nums2[j];
                break;
            }
        }

        result.push(greater);
    }

    return result;
};

// @lc code=end

