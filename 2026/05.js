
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

function push_btn(curr, btn) {
    if (btn[0] === "*") {
        curr = (int(curr) * int(btn.slice(1))) + ""
    } else if (btn[0] === "/") {
        curr = floor(int(curr) / int(btn.slice(1))) + ""
    } else if (btn === "oct") {
        curr = oct(int(curr))
    } else if (btn === "bksp") {
        curr = curr.length === 1 ? "0" : curr.slice(0, curr.length - 1)
    } else if (in_("-", btn)) {
        const [A, B] = btn.split("->")
        curr = curr.replaceAll(A, B);
    } else {
        curr = curr === "0" ? btn : curr + btn
    }
    return curr
}

function push(data) {
    let curr = "0"
    iter(data, btn => {
        curr = push_btn(curr, btn)
    })
    return int(curr)
}

function part1(data) {

	let res = 0;
    data = data.trim().replaceAll("[", "").replaceAll("]", "").split(" ")

    const nums = new set();
    iter(combinations_with_replacement(data, 1), btns => {
        const tmp = push(btns)
        nums.add(tmp)
    })
    range(2, 4)(n => {
        iter(combinations_with_replacement(data, n), btns => {
            iter(unique_permutations(btns), to_push => {
                const tmp = push(to_push)
                nums.add(tmp)
            })
        })
    })
    res = sum([...nums])

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART1");
	return;
}

const _NUMS = new set()
function dfs(curr, btns) {
    if (_NUMS.has(curr)) return
    _NUMS.add(curr)
    iter(btns, btn => {
        let tmp = push_btn(curr, btn)
        if (tmp.length > 4) tmp = curr
        dfs(tmp, btns)
    })
}

function part2(data) {

	let res = 0;
    data = data.trim().replaceAll("[", "").replaceAll("]", "").split(" ")
    dfs("0", data)
    res = sum([..._NUMS].map(n => int(n)))

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART2");
	return;
}

function main() {
	let data = fs.readFileSync("05_input").toString("utf-8");

	part1(data);
	part2(data);
	process.exit(0);
}

main();
