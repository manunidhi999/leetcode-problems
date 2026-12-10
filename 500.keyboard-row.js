/*
 * @lc app=leetcode id=500 lang=javascript
 *
 * [500] Keyboard Row
 */

// @lc code=start
/**
 * @param {string[]} words
 * @return {string[]}
 */

var findWords = function(words) {
    let row1 = "qwertyuiop";
    let row2 = "asdfghjkl";
    let row3 = "zxcvbnm";

    let result = [];

    for (let word of words) {
        let lower = word.toLowerCase();
        let row;

        if (row1.includes(lower[0])) {
            row = row1;
        } else if (row2.includes(lower[0])) {
            row = row2;
        } else {
            row = row3;
        }

        let valid = true;

        for (let char of lower) {
            if (!row.includes(char)) {
                valid = false;
                break;
            }
        }

        if (valid) {
            result.push(word);
        }
    }

    return result;
};

// @lc code=end

