/*
 * @lc app=leetcode id=551 lang=javascript
 *
 * [551] Student Attendance Record I
 */

// @lc code=start
/**
 * @param {string} s
 * @return {boolean}
 */

var checkRecord = function(s) {
    let absent = 0;

    for (let i = 0; i < s.length; i++) {
        if (s[i] === 'A') {
            absent++;
        }

        if (absent >= 2) {
            return false;
        }

        if (i >= 2 && s[i] === 'L' &&
            s[i - 1] === 'L' &&
            s[i - 2] === 'L') {
            return false;
        }
    }

    return true;
};

// @lc code=end

