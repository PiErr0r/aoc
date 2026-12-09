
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

function can(dir, data, y, x) {
    switch (dir) {
        case 'L': {
            const [dy, dx] = [0, -1]
            if (!inBB(y+dy, x+dx, data) ||  in_(data[y+dy][x+dx], '#|7J')) return false
            break;
        }
        case 'R': {
            const [dy, dx] = [0, 1]
            if (!inBB(y+dy, x+dx, data) ||  in_(data[y+dy][x+dx], '#|FL')) return false
            break;
        }
        case 'U': {
            const [dy, dx] = [-1, 0]
            if (!inBB(y+dy, x+dx, data) ||  in_(data[y+dy][x+dx], '#-LJ')) return false
            break;
        }
        case 'D': {
            const [dy, dx] = [1, 0]
            if (!inBB(y+dy, x+dx, data) ||  in_(data[y+dy][x+dx], '#-F7')) return false
            break;
        }
        default: console.assert(false); break;
    }
    return true
}

function must(dir, data, y, x) {
    switch (dir) {
        case 'L': {
            const [dy, dx] = [0, -1]
            if (inBB(y+dy, x+dx, data) && in_(data[y+dy][x+dx], '-FL')) return true
            break;
        }
        case 'R': {
            const [dy, dx] = [0, 1]
            if (inBB(y+dy, x+dx, data) && in_(data[y+dy][x+dx], '-7J')) return true
            break;
        }
        case 'U': {
            const [dy, dx] = [-1, 0]
            if (inBB(y+dy, x+dx, data) && in_(data[y+dy][x+dx], '|7F')) return true
            break;
        }
        case 'D': {
            const [dy, dx] = [1, 0]
            if (inBB(y+dy, x+dx, data) && in_(data[y+dy][x+dx], '|JL')) return true
            break;
        }
        default: console.assert(false); break;
    }
    return false
}

function add_node(data, y, x, dirs) {
    dirs = dirs.split('')
    dirs.sort()
    dirs = dirs.join('')
    switch (dirs) {
        case 'DL': data[y][x] = '7'; break
        case 'DR': data[y][x] = 'F'; break
        case 'DU': data[y][x] = '|'; break
        case 'LR': data[y][x] = '-'; break
        case 'LU': data[y][x] = 'J'; break
        case 'RU': data[y][x] = 'L'; break
    }
}

function get_node(dirs) {
    dirs = dirs.split('')
    dirs.sort()
    dirs = dirs.join('')
    switch (dirs) {
        case 'DL': return '7';
        case 'DR': return 'F';
        case 'DU': return '|';
        case 'LR': return '-';
        case 'LU': return 'J';
        case 'RU': return 'L';
    }
}

function try_repair(data, damaged) {
    let repaired = false
    iter([...damaged], ([y, x]) => {
        console.assert(data[y][x] === '.')
        let dirs = ''
        iter('LRUD', dir => {
            if (can(dir, data, y, x)) dirs += dir
        })
        if (dirs.length >= 2) {
            if (dirs.length === 2) {
                repaired = true
                add_node(data, y, x, dirs)
                damaged.delete([y, x])
            } else {
                let ndirs = ''
                iter('LRUD', dir => {
                    if (must(dir, data, y, x)) ndirs += dir
                })
                if (ndirs.length === 2) {
                    repaired = true
                    add_node(data, y, x, ndirs)
                    damaged.delete([y, x])
                }
            }
        }
    })
    return repaired
}

const COST = {'|': 2, '-': 3, 'F': 5, '7': 7, 'L': 11, 'J': 13}

function calculate_price(data) {
    let S = 0;
    iter(data, (row, y) => {
        iter(row, (col, x) => {
            if (COST[col]) {
                S += (1 + y + x * 1000) * COST[col]
            }
        })
    })
    return S
}



function part1(data) {

	let res = 0;
    data = table(data.trim())

    const damaged = new set();
    iter(data, (row, y) => {
        iter(row, (col, x) => {
            if (col === '.') damaged.add([y, x])
        })
    })
    while (try_repair(data, damaged));
    res = calculate_price(data)

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART1");
	return;
}

const LET = ALPHA_L + ALPHA_U + NUMS
let li = 0

function connect(sy, sx, data, D) {
    const curr = LET[(li++) % LET.length]
    const q = new Queue()
    q.push([sy, sx])
    while (!q.empty()) {
        const [y, x] = q.pop()
        if (!inBB(y, x, data)) continue
        if (data[y][x] === '.' || data[y][x] === '#') continue
        if (D[y][x] !== 0) continue
        D[y][x] = curr
        switch (data[y][x]) {
            case '-': q.push([y, x+1]); q.push([y, x-1]); break
            case '|': q.push([y+1, x]); q.push([y-1, x]); break
            case 'F': q.push([y, x+1]); q.push([y+1, x]); break
            case 'L': q.push([y, x+1]); q.push([y-1, x]); break
            case '7': q.push([y, x-1]); q.push([y+1, x]); break
            case 'J': q.push([y, x-1]); q.push([y-1, x]); break;
        }
    }
}

function get_dirs(node) {
    switch (node) {
        case '-': return [[0, 1], [0, -1]];
        case '|': return [[1, 0], [-1, 0]];
        case 'F': return [[0, 1], [1, 0]];
        case 'L': return [[0, 1], [-1, 0]];
        case '7': return [[0, -1], [1, 0]];
        case 'J': return [[0, -1], [-1, 0]];
    }
}

function make_components(data) {
    const D = empty(data.length, data[0].length)
    iter(data, (row, y) => {
        iter(row, (col, x) => {
            if (col !== '.' && col !== '#' && D[y][x] === 0) {
                connect(y, x, data, D)
            } else {
                if (data[y][x] === '#') D[y][x] = '#'
                else if (data[y][x] === '.') D[y][x] = '.'
            }
        })
    })
    return D
}

function connect_damaged(data, sy, sx) {
    const q = new Queue();
    q.push([sy, sx])
    const seen = new set()
    while (!q.empty()) {
        const [y, x] = q.pop()
        if (seen.has([y, x])) continue
        seen.add([y, x])
        iter(D4, ([dy, dx]) => {
            if (!inBB(y+dy, x+dx, data)) return
            if (data[y+dy][x+dx] !== '.') return
            q.push([y+dy, x+dx])
        })
    }
    return seen
}

function get_damaged(data) {
    const D = []
    let dmg = new set()
    iter(data, (row, y) => {
        iter(row, (col, x) => {
            if (col === '.' && !dmg.has([y, x])) {
                const tmp = connect_damaged(data, y, x);
                dmg = or(dmg, tmp)
                D.push(tmp)
            }
        })
    })
    return D
}

function get_combs(i, mD, cD) {
    const m = mD[i]
    const c = cD[i]
    const res = []
    if (m) {
        if (m.length === 2) res.push(get_node(m))
        else {
            iter(c, cc => {
                res.push(get_node((m + cc).toUpperCase()))
            })
        }
    } else {
        iter(c, c1 => {
            iter(c, c2 => {
                if (c1 === c2) return
                res.push(get_node((c1+c2).toUpperCase()));
            })
        })
    }
    return [...new set(res)]
}

function is_viable(p, data, D, G) {
    iter(D, ([y, x], i) => {
        data[y][x] = p[i]
    })
    let viable = true;
    iter(D, ([y, x], i) => {
        let m = ''
        iter('LRUD', dir => {
            if (must(dir, data, y, x)) m += dir
        })
        if (m.length !== 2) viable = false
        else {
            const node = get_node(m)
            if (node !== p[i]) viable = false
        }
        return !viable
    })
    if (!viable) return viable
    iter(D, ([y, x], i) => {
        const ds = get_dirs(p[i])
        let start = null
        const seen = new set()
        iter(ds, ([dy, dx]) => {
            if (G[y+dy][x+dx] !== '.' && G[y+dy][x+dx] !== '#') {
                start = G[y+dy][x+dx]
                seen.add([y+dy,x+dx])
            }
            return start
        })
        if (start === null) return
        const q = new Queue()
        q.push([y, x])
        while (!q.empty()) {
            const [yy, xx] = q.pop()
            if (seen.has([yy, xx])) continue
            seen.add([yy, xx])
            if (G[yy][xx] === start) {
                viable = false
                break
            } else if (!in_(G[yy][xx], '.#')) {
                break
            }
            const ii = D.findIndex(([Dy, Dx]) => Dy === yy && Dx === xx)
            iter(get_dirs(p[ii]), ([dy, dx]) => {
                q.push([yy+dy, xx+dx])
            })
        }
    })
    return viable
}

function test_viable(G, y, x) {
    let viable = true;
    const ds = get_dirs(G[y][x])
    if (!ds)
    debug(G[y][x], ds)
    iter(ds, ([dy, dx]) => {
        if (!inBB(y+dy, x+dx, G)) {
            viable = false;
            return
        }
        if (G[y+dy][x+dx] === '#') {
            viable = false;
            return
        }
        if (G[y+dy][x+dx] === '.') return
        const nds = new set(get_dirs(G[y+dy][x+dx]))
        if (!nds.has([-dy, -dx])) {
            viable = false
        }
    })
    return viable
}

function dfs(C, D, G, data) {
    const grid = copy(data)
    const P = []
    const _dfs = (i, p) => {
        if (i === C.length) {
            P.push(p)
            return
        }
        iter(C[i], node => {
            const [y, x] = D[i]
            grid[y][x] = node
            if (test_viable(grid, y, x)) {
                _dfs(i + 1, p + node)
            }
            grid[y][x] = '.'
        })
    }
    _dfs(0, "")
    return P;
}

function resolve_damaged(damaged, data, G) {
    const D = [...damaged]
    debug(data.length, data[0].length, ...D)
    const mD = empty(D.length)
    const cD = empty(D.length)
    iter(D, ([y, x], i) => {
        let mdirs = ''
        let cdirs = ''
        iter('LRUD', dir => {
            if (must(dir, data, y, x)) mdirs += dir
            else if (can(dir, data, y, x)) cdirs += dir.toLowerCase()
        })
        mD[i] = mdirs
        cD[i] = cdirs
    })
    const C = []
    range(D.length)(i => {
        C.push(get_combs(i, mD, cD))
    })

    debug(...C)
    const pp = prod(C.map(cc => cc.length))
    debug(pp)
    if (pp < 20000000) {
        const P = dfs(C, D, G, data)
        cnt = 0;
        let done = null
        iter(P, p => {
            if (is_viable(p, copy(data), D, G)) {
                //debug("HERE",p.flat(Infinity))
                done = p
                ++cnt
            }
        })
        if (cnt === 1) {
            iter(done, (node, i) => {
                const [y, x] = D[i]
                data[y][x] = node
            })
            debug("#####",C)
            debug(cnt)
        }
        debug("$$", cnt)
    } else {
        const findmaxi = (arr, fn, without) => {
            let mx = -1;
            let mxi = -1;
            iter(arr, (nod, i) => {
                if (!without.has(i) && fn(nod) > mx) {
                    mx = fn(nod)
                    mxi = i
                }
            })
            return mxi
        }
        const II_ = new set()
        while (II_.size < ceil(C.length / 6)) {
            II_.add(findmaxi(C, a => a.length, II_))
        }
        const II = [...II_].sort((a, b) => a-b)
        let PP = C[II[0]];
        iter(II.slice(1), ii => {
            PP = product(PP, C[ii])
        })
        const ratio = 100 / PP.length;
        PP = PP.filter(_ => Math.random() > 1 - ratio)
        debug(PP.length)
        iter(PP, (pp, ppi) => {
            pp = pp.flat(Infinity)
            let pi = 0;
            const tmp_C = C.map((cc, i) => {
                if (II[pi] === i) return pp[pi++]
                return cc
            })
            const P = dfs(tmp_C, D, G, data)
            cnt = 0;
            let done = null
            iter(P, p => {
                if (is_viable(p, copy(data), D, G)) {
                    //debug("HERE",p.flat(Infinity))
                    done = p
                    ++cnt
                }
            })
            if (cnt === 1) {
                iter(done, (node, i) => {
                    const [y, x] = D[i]
                    data[y][x] = node
                })
                debug("#####",C)
                debug(cnt)
                return true
            }
            debug("$$", cnt, ppi, PP.length)
            if (cnt) return true
        })
    }
}

function part2(data) {

	let res = 0;
    data = table(data.trim())

    const damaged = new set();
    iter(data, (row, y) => {
        iter(row, (col, x) => {
            if (col === '.') damaged.add([y, x])
        })
    })
    while (try_repair(data, damaged));
    res = calculate_price(data)
    disp(data)
    let D
    do {
        D = get_damaged(data)
        sort(D, (a, b) => a.size - b.size)
        iter(D, (damaged, di) => {
            li = 0
            const G = make_components(data)
            resolve_damaged(damaged, data, G)
            //disp(G)
            //if (di >= D.length * 4 / 5) return true
            debug(di, D.length)
            //if (di === 2)
              //  process.exit()
        })
        li = 0
        disp(make_components(data))
        disp(data)
        //return
    } while (D.length)

	debug(res);
	if (res) exec(`echo ${res} | xclip -sel clip -rmlastnl`);
	console.log("END OF PART2");
	return;
}

function main() {
	let data = fs.readFileSync("09_input").toString("utf-8");

	part1(data);
	part2(data);
	process.exit(0);
}

main();
