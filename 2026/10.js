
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

function bfs(G, R) {
    const q = new Queue()
    iter(R, ([ry, rx], i) => {
        q.push([i, ry, rx, 0, ''])
    })
    const SS = empty(R.length)
    const res = empty(R.length)
    const seen = new set()
    while (!q.empty()) {
        const [id, y, x, w, S] = q.pop()
        if (res[id]) continue
        if (seen.has([id, y, x])) continue
        seen.add([id, y, x])
        if (G[y][x] === 'S') {
            res[id] = w;
            SS[id] = S
            debug(id, S)
            if (res.every(rw => rw !== 0)) break
        }
        iter(D4, ([dy, dx]) => {
            const [ny, nx] = [y+dy, x+dx]
            if (!inBB(ny, nx, G)) return
            if (G[ny][nx] === '#' || seen.has([id, ny, nx])) return
            const dir = dy ? (dy === 1 ? 'D' : 'U') : dx === 1 ? 'R' : 'L'
            q.push([id, ny, nx, w + 1, S + dir])
        })
    }
    return [res, SS]
}

function part1(data) {

	let res = 0;
    data = getGroups(data)

    res = 1
    iter(data, G => {
        G = table(G)
        const R = []
        iter(G, (row, y) => {
            iter(row, (col, x) => {
                if (col === '@') {
                    G[y][x] = '.'
                    R.push([y, x])
                }
            })
        })
        res *= sum(bfs(G, R)[0])
    })

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART1");
	return;
}

function try_to_finish(R, SS, G, w) {
    let res = false
    let ret = -1
    iter(SS, ss => {
        const sst = ss.length > 30 ? 30 : ss.length
        const pad = ss.length > 30 ? ss.length - sst: 0;
        range(sst)(start => {
            let nR = copy(R)
            iter(ss.slice(pad + start), (dir, i) => {
                let dy, dx
                switch (dir) {
                    case 'U': dy = -1; dx = 0; break
                    case 'D': dy = 1; dx = 0; break
                    case 'L': dy = 0; dx = -1; break
                    case 'R': dy = 0; dx = 1; break
                }
                nR = nR.map(([ry, rx]) => {
                    const [ny, nx] = [ry+dy, rx+dx]
                    if (!inBB(ny, nx, G) || G[ny][nx] === '#') return [ry, rx]
                    return [ny, nx]
                })
                if (nR.every(([ry, rx]) => G[ry][rx] === 'S')) {
                    // debug('##', ss.slice(pad + start, pad + start + i + 1))
                    res = true;
                    ret = w + i + 1
                    return true
                }
            })
            return res
        })
        return res;
    })
    return ret
}

function push_starts_to_q(q, SS, G, R) {
    const mn = floor(SS.reduce((acc, curr) => {
        acc = min(acc, curr.length / 3)
        return acc
    }, 1e9))
    iter(SS, ss => {
        nR = copy(R)
        iter(ss, (dir, i) => {
            let dy, dx
            switch (dir) {
                case 'U': dy = -1; dx = 0; break
                case 'D': dy = 1; dx = 0; break
                case 'L': dy = 0; dx = -1; break
                case 'R': dy = 0; dx = 1; break
            }
            nR = nR.map(([ry, rx]) => {
                const [ny, nx] = [ry+dy, rx+dx]
                if (!inBB(ny, nx, G) || G[ny][nx] === '#') return [ry, rx]
                return [ny, nx]
            })
            if (i >= mn) return true
        })
        q.push([copy(nR), mn + 1, ss.slice(0, mn + 1)])
    })
}

function broad_bfs(G, RR) {
    const SS = bfs(G, RR)[1]
    const prob = SS.reduce((acc, curr) => {
        acc += curr;
        return acc
    }, "LRUDLRUDLRUD").split("").sort()

    const q = new Queue()
    q.push([RR, 0, ''])
    const seen = new set()
    let i = 0;
    let ret = 1e9
    let cnt = 0
    while (!q.empty()) {
        ++i;
        const [R, w, S] = q.pop()
        if (w > ret) continue
        if (i % 10000 === 0) {
            debug(i, q.size(), w, ret, ...R)
        }
        if (i % 100000 === 0) {
            q.q = q.q.filter(rr => !seen.has(rr[0]))
        }
        if (seen.has(R)) continue
        seen.add(R)
        if (R.every(([ry, rx]) => G[ry][rx] === 'S')) {
            debug(S)
            return w
        }
        const f = try_to_finish(R, SS, G, w)
        if (f !== -1) {
            // debug(S)
            // return f
            if (f < ret) {
                debug("mini")
                debug("TRIED SUCCEDED", S, f)
                ret = f
            } else if (f === ret) {
                debug(cnt)
                if (cnt === 10) return ret
                ++cnt
            }
        }
        /*
        let nR;
        const tried = new set()
        do {
            const dir = prob[floor(Math.random() * prob.length)]
            tried.add(dir)
            let dy, dx
            switch (dir) {
                case 'U': dy = -1; dx = 0; break
                case 'D': dy = 1; dx = 0; break
                case 'L': dy = 0; dx = -1; break
                case 'R': dy = 0; dx = 1; break
            }
            nR = R.map(([ry, rx]) => {
                const [ny, nx] = [ry+dy, rx+dx]
                if (!inBB(ny, nx, G) || G[ny][nx] === '#') return [ry, rx]
                return [ny, nx]
            })
            if (seen.has(nR)) continue
            q.push([nR, w + 1])
        } while (tried.size !== 3)
        continue
        */
        iter(D4, ([dy, dx]) => {
            const nR = R.map(([ry, rx]) => {
                const [ny, nx] = [ry+dy, rx+dx]
                if (!inBB(ny, nx, G) || G[ny][nx] === '#') return [ry, rx]
                return [ny, nx]
            })
            if (seen.has(nR)) return
            const dir = dy ? (dy === 1 ? 'D' : 'U') : dx === 1 ? 'R' : 'L'
            q.push([nR, w + 1, S + dir])
        })
    }
    return ret
}

function part2(data) {

	let res = 0;
    data = getGroups(data)
    data.reverse()
    // run with reverse and without because B and C last a long time
    // run until you get good enough numbers
    // { A: 29, B: 24, C: 35, D: 67, E: 553 }

    res = 1
    iter(data, G => {
        G = table(G)
        const R = []
        iter(G, (row, y) => {
            iter(row, (col, x) => {
                if (col === '@') {
                    G[y][x] = '.'
                    R.push([y, x])
                }
            })
        })
        const tmp = broad_bfs(G, R)
        debug("!!!!!", tmp)
        res *= tmp
    })

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART2");
	return;
}

function main() {
	let data = fs.readFileSync("10_input").toString("utf-8");

	part1(data);
	part2(data);
	process.exit(0);
}

main();
