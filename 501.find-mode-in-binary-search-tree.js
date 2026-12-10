/*
 * @lc app=leetcode id=501 lang=javascript
 *
 * [501] Find Mode in Binary Search Tree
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
 * @return {number[]}
 */

var findMode = function(root) {
    let result = [];
    let prev = null;
    let count = 0;
    let maxCount = 0;
    let hasPrev = false;

    function inorder(node) {
        if (node === null) {
            return;
        }

        inorder(node.left);

        if (hasPrev && node.val === prev) {
            count++;
        } else {
            count = 1;
        }

        if (count > maxCount) {
            maxCount = count;
            result = [node.val];
        } else if (count === maxCount) {
            result.push(node.val);
        }

        prev = node.val;
        hasPrev = true;

        inorder(node.right);
    }

    inorder(root);

    return result;
};

// @lc code=end

