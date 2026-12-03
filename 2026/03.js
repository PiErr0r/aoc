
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

function is_square(data, y, x1, x2) {
    const d = x2 - x1;
    if (!inBB(y + d, x2, data)) return 0
    const ds = [[0, 0], [0, 1], [1, 0], [1, 1]]
    return ds.every(([dy, dx]) => data[y+dy*d][x1+dx*d] === '#')
}

function part1(data) {

	let res = 0;
    data = table(data.trim())
    const G = {}
    iter(data, (row, y) => {
        G[y] = []
        iter(row, (col, x) => {
            if (col === '#')
                G[y].push(x)
        })
        sort(G[y])
    })
    iter(keys(G), y => {
        y = int(y)
        for (let i = 0; i < G[y].length; ++i) {
            const x1 = G[y][i]
            for (let j = i + 1; j < G[y].length; ++j) {
                const x2 = G[y][j];
                res += is_square(data, y, x1, x2)
            }
        }
    })

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART1");
	return;
}

function is_square_rot(data, y1, y2, x1, x2) {
    const dy = y2 - y1;
    const dx = x2 - x1;
    let valid = inBB(y1 + (dx + dy), x1 + (dx - dy), data) && inBB(y1 + dx, x1 - dy, data)
    if (!valid) return 0
    return data[y1+(dx+dy)][x1+(dx-dy)] === '#' && data[y1+dx][x1-dy] === '#'
}

function part2(data) {

	let res = 0;
    data = table(data.trim())
    const G = {}
    iter(data, (row, y) => {
        G[y] = []
        iter(row, (col, x) => {
            if (col === '#')
                G[y].push(x)
        })
        sort(G[y])
    })
    const ys = keys(G).map(y => int(y))
    sort(ys)
    for (let yi = 0; yi < ys.length; ++yi) {
        const y1 = ys[yi]
        for (let i = 0; i < G[y1].length; ++i) {
            const x1 = G[y1][i]
            for (let yj = yi; yj < ys.length; ++yj) {
                const y2 = ys[yj]
                for (let j = 0; j < G[y2].length; ++j) {
                    const x2 = G[y2][j];
                    if (x2 <= x1) continue;
                    res += is_square_rot(data, y1, y2, x1, x2)
                }
            }
        }
    }

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART2");
	return;
}

function main() {
	let data = fs.readFileSync("03_input").toString("utf-8");

	part1(data);
	part2(data);
	process.exit(0);
}

main();
