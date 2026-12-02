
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
    data = singles(data)
    const path = "roygbv"
    let i = 0;
    iter(data, nxt => {
        const nxt_i = path.indexOf(nxt)
        console.assert(nxt_i !== -1)
        const curr_i = i % path.length;
        i += (nxt_i <= curr_i ? nxt_i + path.length : nxt_i) - curr_i
    })
    res = i

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART1");
	return;
}

function part2(data) {

	let res = 0;
    data = singles(data)
    const path = "roygbv"
    const D = new DD();
    iter(path, l => { D[l] });
    iter(data, l => { D[l]++ });
    let i = 0;
    while(keys(D).some(k => D[k] > 0)) {
        let mxi = 0;
        let mxl = null;
        iter(path, nxt => {
            if (D[nxt] === 0) return
            const nxt_i = path.indexOf(nxt)
            console.assert(nxt_i !== -1)
            const curr_i = i % path.length;
            const step = (nxt_i <= curr_i ? nxt_i + path.length : nxt_i) - curr_i
            if (step > mxi) {
                mxi = step
                mxl = nxt
            }
        })
        i += mxi + (path.length * (D[mxl] - 1))
        D[mxl] = 0;
    }
    res = i

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART2");
	return;
}

function main() {
	let data = fs.readFileSync("02_input").toString("utf-8");

	part1(data);
	part2(data);
	process.exit(0);
}

main();
