/*
 * @lc app=leetcode id=530 lang=javascript
 *
 * [530] Minimum Absolute Difference in BST
 */

// @lc code=start
/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */
var getMinimumDifference = function(root) {
    let prev = null;
    let minDiff = Infinity;

    function inorder(node) {
        if (node === null) {
            return;
        }
        inorder(node.left);

        if (prev !== null) {
            let diff = node.val - prev;
            minDiff = Math.min(minDiff, diff);
        }

        prev = node.val;

        inorder(node.right);
    }
    inorder(root);

    return minDiff;
};
// @lc code=end

