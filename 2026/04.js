
const fs = require('fs');
const { exec } = require("child_process");
const { ALPHA_L, ALPHA_U, NUMS, D4, D6, D8, MOD } = require("../lib");
const { joseph, findCycle, rangeOverlap } = require("../lib");
const { cache } = require("../lib");
const { bin, float, hex, int, num, oct } = require("../lib");
const { range, drange, trange, iter, diter, titer } = require("../lib");
const { copy,	entries, in_, inBB, keys, sort, values } = require("../lib");
const { binSearch, Counter, DD, empty, FastQueue, PriorityQueue, Queue, RBTree, set, Stack } = require("../lib");
const { areaInt, circumference, manDist, shoelace } = require("../lib");
const { ord, chr, count, debug, disp, disp3, crt, gcd, lcm, modPow, modPowBig, modInv, mod, prod, prodBig, randint, sum, sumBig, transpose } = require("../lib");
const { digits, ints,	floats,	singles,	words,	lines,	table,	groups,	getGroups,	groupsWith,	parse,	parseLine, scanf } = require ('../lib');
const { min, max, random, abs, ceil, floor, log, log10, log2, round, sign, sin, cos, tan, asin, acos, atan, atan2, sqrt, PI } = Math;
const { disjoint, isSubset, isSuperset, or, and, xor, sub } = set;
const { getExecStr } = require("../lib/post");
const { combinations, combinations_with_replacement, next_permutation, product, unique_permutations } = require("../lib");

const L = "roygbv"

function repeated(pre, row) {
    let valid = true;
    let i = 0;
    while (i < row.length && valid) {
        if (row[i] !== pre[i % pre.length] && row[i] !== "?") {
            valid = false
        }
        ++i;
    }
    return valid
}

function dfs(pre, row, i) {
    if (pre.length === 0 || !repeated(pre, row)) {
        if (row[i] !== "?") {
            return dfs(pre + row[i], row, i + 1)
        } else {
            let curr = Infinity;
            for (let j = 0; j < L.length; ++j) {
                curr = min(curr, dfs(pre + L[j], row, i + 1))
            }
            return curr;
        }
    } else {
        return pre.length
    }
}

function part1(data) {

	let res = 0;
    data = lines(data.trim()).map(r => singles(r))

    iter(data, row => {
        const tmp = dfs("", row, 0)
        res += tmp
    })

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART1");
	return;
}

function repeated(pre, row) {
    let valid = true;
    let i = 0;
    while (i < row.length && valid) {
        if (row[i] !== pre[i % pre.length] && row[i] !== "?" && pre[i % pre.length] !== "?") {
            valid = false
        }
        ++i;
    }
    return valid
}

function part2(data) {

	let res = 0;
    data = lines(data.trim()).join("")
    const D = {};
    iter(L, l => {
        D[l] = []
    })
    iter(data, (r, i) => {
        if (r === "?") {
            pre = data.slice(0, i - 1)
            iter(L, l => {
                if (repeated(pre + l, data)) {
                    D[l].push(i)
                }
            })
        }
    })
    res = Infinity
    iter(L, l => {
        const mn = min(...D[l])
        res = min(res, mn)
    })

	debug(res);
    debug("If too high then halved is possible:", res >> 1)
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART2");
	return;
}

function main() {
	let data = fs.readFileSync("04_input").toString("utf-8");

	part1(data);
	part2(data);
	process.exit(0);
}

main();
