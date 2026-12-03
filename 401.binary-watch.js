/*
 * @lc app=leetcode id=401 lang=javascript
 *
 * [401] Binary Watch
 */

// @lc code=start
/**
 * @param {number} turnedOn
 * @return {string[]}
 */

var readBinaryWatch = function(turnedOn) {
    let result = [];

    for (let hour = 0; hour < 12; hour++) {
        for (let minute = 0; minute < 60; minute++) {

            let count = 0;

            let h = hour;
            let m = minute;

            // Count ON LEDs in hours
            while (h > 0) {
                count += h & 1;
                h = h >> 1;
            }

            // Count ON LEDs in minutes
            while (m > 0) {
                count += m & 1;
                m = m >> 1;
            }

            if (count === turnedOn) {
                result.push(hour + ":" + String(minute).padStart(2, "0"));
            }
        }
    }

    return result;
};

// @lc code=end

