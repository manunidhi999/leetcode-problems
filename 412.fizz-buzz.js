/*
 * @lc app=leetcode id=412 lang=javascript
 *
 * [412] Fizz Buzz
 */

// @lc code=start
/**
 * @param {number} n
 * @return {string[]}
 */
var fizzBuzz = function(n) {
    let answer = [];

    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            answer.push("FizzBuzz");
        } 
        else if (i % 3 === 0) {
            answer.push("Fizz");
        } 
        else if (i % 5 === 0) {
            answer.push("Buzz");
        } 
        else {
            answer.push(String(i));
        }
    }

    return answer;
};
// @lc code=end

