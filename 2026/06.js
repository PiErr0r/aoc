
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

function man_dist(start, G, dist) {
    const res = new set()
    const q = new Queue()
    q.push([start, 0])
    const seen = new set()
    while (!q.empty()) {
        const [k, d] = q.pop()
        if (d === dist) {
            res.add(k)
            continue
        }
        if (seen.has(k)) continue
        seen.add(k)
        iter(G[k], kk => {
            q.push([kk, d + 1])
        })
    }
    return res
}

function part1(data) {

	let res = 0;
    data = lines(data.trim()).map(r => ints(r.replace('-', ' ')))
    const G = {}
    iter(data, ([from, ...tos]) => {
        if (!(from in G)) G[from] = []
        iter(tos, to => {
            if (!(to in G)) G[to] = []
            G[from].push(to)
            G[to].push(from)
        })
    })
    let same_from_corners = new set(keys(G).map(k => int(k)))
    const dist = int(sqrt(same_from_corners.size) - 1)
    iter(keys(G), k => {
        if (G[k].length === 2) {
            const tmp = man_dist(k, G, dist)
            same_from_corners = and(same_from_corners, tmp)
        }
    })
    console.assert(same_from_corners.size === 1)
    res = [...same_from_corners][0]

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART1");
	return;
}

function find_dist(from, to, G) {
    const q = new Queue()
    q.push([from, 0])
    const seen = new set()
    while (!q.empty()) {
        const [k, d] = q.pop()
        if (k === to) return d
        if (seen.has(k)) continue
        seen.add(k)
        iter(G[k], kk => {
            q.push([kk, d + 1])
        })
    }
    console.assert(false, `Key ${to} not found in graph from node ${from}`)
    return -1
}

function circle_pts(y, x, d) {
    const res = new set()
    range(0, d)(n => {
        res.add([y + n, x + (d-n)])
        res.add([y - n, x - (d-n)])
        res.add([y + n, x - (d-n)])
        res.add([y - n, x + (d-n)])
        res.add([y + (d-n), x + n])
        res.add([y - (d-n), x - n])
        res.add([y + (d-n), x - n])
        res.add([y - (d-n), x + n])
    })
    return res
}


function triangulate(find, D, G) {
    const K = keys(D).map(k => int(k))
    const d = find_dist(K[0], find, G)
    let S = circle_pts(...D[K[0]], d);
    iter(K.slice(1), k => {
        const d1 = find_dist(k, find, G)
        const S1 = circle_pts(...D[k], d1)
        S = and(S, S1)
        if (S.size === 1) return true;
    })
    return S
}

function part2(data) {

	let res = 0;
    data = lines(data.trim()).map(r => ints(r.replace('-', ' ')))
    const G = {}
    iter(data, ([from, ...tos]) => {
        if (!(from in G)) G[from] = []
        iter(tos, to => {
            if (!(to in G)) G[to] = []
            G[from].push(to)
            G[to].push(from)
        })
    })
    const D = {
        1: [47, 30],
        2: [29, 59],
        3: [56, 35]
    }

    while (!(2026 in D)) {
        const missing = keys(G).filter(k => !(k in D)).map(k => int(k))
        iter(missing, k => {
            const T = triangulate(k, D, G)
            console.assert(T.size !== 0)
            if (T.size === 1) {
                D[k] = [...T][0]
            }
        })
    }

    res = D[2026].join(",")
	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART2");
	return;
}

function main() {
	let data = fs.readFileSync("06_input").toString("utf-8");

	part1(data);
	part2(data);
	process.exit(0);
}

main();
