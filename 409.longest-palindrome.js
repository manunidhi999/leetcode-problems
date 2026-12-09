/*
 * @lc app=leetcode id=409 lang=javascript
 *
 * [409] Longest Palindrome
 */

// @lc code=start
/**
 * @param {string} s
 * @return {number}
 */
var longestPalindrome = function(s) {
    let count = {};
    let length = 0;

    for(let char of s) {
        count[char] = (count[char] || 0) + 1;
    }
    let hasOdd = false;

    for (let char in count) {
        if(count[char] % 2 === 0) {
            length += count[char];
        }else{
            length += count[char] - 1;
            hasOdd = true;
        }
    } 

    if (hasOdd) {
        length += 1;
    }
    return length;
};
// @lc code=end

