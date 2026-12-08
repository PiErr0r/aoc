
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

function part1(data) {

	let res = 0;
    const seed = data.split("\n")[0].split(" ")[1]
    const [start, len] = ints(data)
    let S = seed
    let i = 0;
    let l = 1;
    while (S.length < start + len) {
        const s = S.slice(i, i + l).split("").reverse().join("")
        S += s
        ++i;
        ++l;
    }
    res = S.slice(start - 1, start - 1 + len)

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART1");
	return;
}

function part2(data) {

	let res = 0;
    const ADD = 100000000000000;
    const seed = data.split("\n")[0].split(" ")[1]
    const [start, len] = ints(data)
    let S = seed
    let i = 0;
    let l = 1;
    let pp = seed.length + 1
    while (S.length < start + ADD + len) {
        if (pp <= start + ADD && start + ADD < pp + l) {
            let s = S.slice(i, i + l)
            s = s.split("").reverse().join("")
            res = s.slice(start + ADD - pp, start + ADD - pp + len)
            break
        }
        if (S.length < 100000000) {
            let s = S.slice(i, i + l)
            s = s.split("").reverse().join("")
            S += s
        }
        pp += l;
        ++i;
        ++l;
    }

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART2");
	return;
}

function main() {
	let data = fs.readFileSync("08_input").toString("utf-8");

	part1(data);
	part2(data);
	process.exit(0);
}

main();
