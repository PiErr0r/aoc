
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

function bfs(G, start) {
    const q = new Queue();
    const [s, m, l] = [0, floor(G.length/2), G.length - 1]
    switch (start) {
        case 'L': q.push([m, s, 0]); break;
        case 'R': q.push([m, l, 0]); break;
        case 'U': q.push([s, m, 0]); break;
        case 'D': q.push([l, m, 0]); break;
        default: console.assert(false); break
    }
    const seen = new set()
    const ret = {}
    while (!q.empty()) {
        const [y, x, w] = q.pop()
        if (seen.has([y, x])) continue
        seen.add([y, x])
        iter(D4, ([dy, dx]) => {
            const [ny, nx] = [y+dy, x+dx]
            if (!inBB(ny, nx, G)) {
                if (ny === m) {
                    if (nx === s - 1) {
                        if (start !== 'L') ret['L'] = w
                    } else /*nx === l + 1*/ {
                        if (start !== 'R') ret['R'] = w
                    }
                } else /*nx === m*/ {
                    if (ny === s - 1) {
                        if (start !== 'U') ret['U'] = w
                    } else /*ny === l + 1*/ {
                        if (start !== 'D') ret['D'] = w
                    }
                }
                return
            }
            if (G[ny][nx] === '#') return
            if (seen.has([ny, nx])) return
            q.push([ny, nx, w + 1])
        })
    }
    return ret
}

function part1(data) {

	let res = 0;
    data = getGroups(data.trim(), '\n\n\n')
    const R = {}
    iter(data, r => {
        const [_name, _rec, _mun] = r.split('\n\n')
        const name = _name.split(" ")[1][1]
        const rec = table(_rec)
        const mun = table(_mun)
        R[name] = {rec, mun}
    })
    disp(R.T.mun)
    const G = {}
    iter(keys(R), room => {
        G[room] = []
        iter("LRUD", start => {
            const tmp = bfs(R[room].mun, start)
            G[room].push(tmp)
        })
    })
    // debug(...values(G))
    iter(keys(R), room => {
        iter(R[room].rec, rr => {
            iter(R[rr[0]].rec, row => {
                if (values(G[row[0]][0]).length)
                    debug(room, rr[0], row[0], G[row[0]][0])
            })
        })
    })

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART1");
	return;
}

function part2(data) {

	let res = 0;

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART2");
	return;
}

function main() {
	let data = fs.readFileSync("12_input").toString("utf-8");

	part1(data);
	part2(data);
	process.exit(0);
}

main();
