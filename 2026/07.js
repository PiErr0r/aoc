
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

function get(D, k) {
    if (!(k in D)) return [null, null]
    const y = D[k].y
    const x = D[k].x
    return [y, x]
}

function resolve(D) {
    let changed = false
    iter(keys(D), k => {
        if (D[k].x === null && D[k].y === null) {
            if (D[k].f !== null) {
                const [source, dy, dx] = D[k].f
                const [y, x] = get(D, source)
                if (y !== null && x !== null) {
                    D[k].y = y + dy
                    D[k].x = x + dx
                    changed = true
                }
            } else if (D[k].b !== null) {
                const [A, B] = D[k].b
                const [ya, xa] = get(D, A)
                const [yb, xb] = get(D, B)
                if (ya !== null && xa !== null && yb !== null && xb !== null) {
                    const y = int((ya + yb) / 2)
                    const x = int((xa + xb) / 2)
                    D[k].y = y
                    D[k].x = x
                    changed = true
                }
            } else {
                console.assert(false, "Bad resolve", k, D[k])
            }
        }
    })
    return changed
}

function part1(data) {

	let res = 0;
    data = lines(data.trim())
    const D = {}
    iter(data, r => {
        const [node, ...rest] = r.split(" ")
        D[node] = {y: null, x: null, f: null, b: null}
        if (in_("at", rest)) {
            const [y, x] = ints(rest.at(-1))
            D[node].y = y
            D[node].x = x
        } else if (in_("from", rest)) {
            const [dy, dx] = ints(rest[1])
            const source = rest.at(-1)
            D[node].f = [source, dy, dx]
        } else if (in_("between", rest)) {
            const [_1, _2, A, _3, B] = rest
            D[node].b = [A, B]
        } else {
            console.assert(false, "Bad parse")
        }
    })
    let i = 0
    while (D["SHOVEL"].x === null && D["SHOVEL"].y === null) {
        resolve(D)
    }
    res = `${D["SHOVEL"].y},${D["SHOVEL"].x}`

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART1");
	return;
}

function resolve_2(D) {
    let changed = false
    iter(keys(D), k => {
        if (D[k].x === null && D[k].y === null) {
            iter(D[k].r, curr => {
                if (curr.f !== null) {
                    const [source, dy, dx] = curr.f
                    const [y, x] = get(D, source)
                    if (y !== null && x !== null) {
                        D[k].y = y + dy
                        D[k].x = x + dx
                        changed = true
                    }
                } else if (curr.b !== null) {
                    const [A, mid, B] = curr.b
                    if (mid === null) {
                        const [ya, xa] = get(D, A)
                        const [yb, xb] = get(D, B)
                        if (ya !== null && xa !== null && yb !== null && xb !== null) {
                            const y = int((ya + yb) / 2)
                            const x = int((xa + xb) / 2)
                            D[k].y = y
                            D[k].x = x
                            changed = true
                        }
                    } else {
                        const [ym, xm] = get(D, mid)
                        const [yb, xb] = get(D, B)
                        if (ym !== null && xm !== null && yb !== null && xb !== null) {
                            const dy = ym - yb
                            const dx = xm - xb
                            D[k].y = ym + dy
                            D[k].x = xm + dx
                        }
                    }
                } else {
                    console.assert(false, "Bad resolve", k, D[k])
                }
            })
        }
    })
    return changed
}

const SEEN = new set()
function resolve_3(D, start) {
    if (SEEN.has(start)) return [D[start].y, D[start].x]
    const {y, x} = D[start]
    if (y !== null && x !== null)
        return [y, x]
    //debug(start, D[start])
    SEEN.add(start)
    iter(D[start].r, curr => {
        if (curr.f !== null) {
            const [node, dy, dx] = curr.f
            const [yy, xx] = resolve_3(D, node)
            if (yy !== null && xx !== null) {
                D[start].y = yy + dy
                D[start].x = xx + dx
                return true
            }
        } else if (curr.b !== null) {
            const [A, mid, B] = curr.b
            if (mid === null) {
                const [ya, xa] = resolve_3(D, A)
                const [yb, xb] = resolve_3(D, B)
                if (ya !== null && xa !== null && yb !== null && xb !== null) {
                    const y = int((ya + yb) / 2)
                    const x = int((xa + xb) / 2)
                    D[start].y = y
                    D[start].x = x
                    return true
                }
            } else {
                const [ym, xm] = resolve_3(D, mid)
                const [yb, xb] = resolve_3(D, B)
                if (ym !== null && xm !== null && yb !== null && xb !== null) {
                    const dy = ym - yb
                    const dx = xm - xb
                    D[start].y = ym + dy
                    D[start].x = xm + dx
                    return true
                }
            }
        }
    })
    SEEN.delete(start)
    return [D[start].y, D[start].x]
}

function part2(data) {

	let res = 0;
    data = lines(data.trim())
    const D = {}
    iter(data, r => {
        const [node, ...rest] = r.split(" ")
        if (!(node in D))
            D[node] = {y: null, x: null, r: []}
        const curr = {f: null, b: null}
        if (in_("at", rest)) {
            const [y, x] = ints(rest.at(-1))
            D[node].y = y
            D[node].x = x
        } else if (in_("from", rest)) {
            const [dy, dx] = ints(rest[1])
            const source = rest.at(-1)
            curr.f = [source, dy, dx]
            if (source in D) {
                D[source].r.push({b: null, f: [node, -dy, -dx]})
            } else {
                D[source] = {y: null, x: null, r: [{b: null, f: [node, -dy, -dx]}]}
            }
        } else if (in_("between", rest)) {
            const [_1, _2, A, _3, B] = rest
            curr.b = [A, null, B]
            if (A in D) {
                D[A].r.push({f: null, b: [null, node, B]})
            } else {
                D[A] = {y: null, x: null, r: [{f: null, b: [null, node, B]}]}
            }
            if (B in D) {
                D[B].r.push({f: null, b: [null, node, A]})
            } else {
                D[B] = {y: null, x: null, r: [{f: null, b: [null, node, A]}]}
            }
        } else {
            console.assert(false, "Bad parse")
        }
        D[node].r.push({...curr})
    })
    let changed = true
    while (changed) {
        changed = resolve_2(D)
    }
    resolve_3(D, 'X')
    debug("###",D['X'])
    return

    let mnx = 1e9, mny = 1e9, mxx = -1e9, mxy = -1e9;
    const coords = new set()
    let e = 0
    iter(keys(D), k => {
        const {y, x} = D[k]
        if (y !== null && x !== null) {
            if (coords.has([y, x])) debug(k, y, x)
            coords.add([y, x])
            mny = min(mny, y)
            mxy = max(mxy, y)
            mnx = min(mnx, x)
            mxx = max(mxx, x)
        } else ++e
    })
    let checked = 0
    let mx = 0
    iter(keys(D), k1 => {
        const {y: y1, x: x1} = D[k1]
        if (y1 === null || x1 === null) return
        iter(keys(D), k2 => {
            if (k1 === k2) return
            const {y: y2, x: x2} = D[k2]
            if (y2 === null || x2 === null) return
            const dy = abs(y1 - y2)
            const dx = abs(x1 - x2)
            ++checked
            if (dy === 0 && dx === 0) return
            let cnt = coords.has([y1+dy, x1+dx]) + coords.has([y1-dy, x1+dx]) + coords.has([y1+dy, x1-dx]) + coords.has([y1-dy, x1-dx])
            mx = max(mx, cnt)
            if (coords.has([y1+dy, x1+dx]) && coords.has([y1-dy, x1+dx]) && coords.has([y1+dy, x1-dx]) && coords.has([y1-dy, x1-dx])) {
                debug(y1, x1, dy, dx, k1, k2)
                //res = `${y1},${x1}`
                //return true
            }
        })
        return res
    })
    debug(keys(D).length, keys(D).length * keys(D).length, checked, e, e*e, coords.size)

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART2");
	return;
}

function main() {
	let data = fs.readFileSync("07_input").toString("utf-8");

	part1(data);
	part2(data);
	process.exit(0);
}

main();
