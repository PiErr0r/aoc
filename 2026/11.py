from random import randint

with open('11_input') as f:
    data = f.read().strip().split('\n')

acc = 2026
for r in data:
    r = r.replace("acc = ", "")
    if 'if' in r:
        r += ' else acc'
    acc = eval(r)
print(acc)
# exit()

'''
acc = acc + 513
acc = acc + -1 if acc < 300
acc = 420 - acc


acc = x
acc = x + 513
1acc = x + 513 - 1 [acc < 300]
2acc = x + 513     [acc >= 300]
1acc = 420 - x - 513 + 1
2acc = 420 - x - 513

acc = y
y = 420 - acc
'''

def minmax(t):
    return  (min(t), max(t))

def merge(arr):
    res = []
    check = lambda a, b: b[0] <= a[1] and b[1] >= a[0]
    for r in arr:
        if len(res) == 0:
            res.append(r)
            continue
        while len(res) > 0 and check(res[-1], r):
            a1, b1 = res.pop()
            a2, b2 = r
            r = (min(a1, a2), max(b1, b2))
        res.append(r)
    return res

def bin_search(_lo, _hi, fn, yes):
    lo, hi = _lo, _hi
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if fn(mid) == yes:
            if fn(lo) == yes:
                lo = mid + 1
            else:
                hi = mid
        else:
            if fn(lo) == yes:
                hi = mid
            else:
                lo = mid + 1
    if fn(_lo) == yes:
        a, b = minmax((_lo, hi))
        return a, b
    else:
        a, b = minmax((hi, _hi))
        while fn(a - 1) == yes: a -= 1
        return a, b

def satisfy(yes, arr, fn):
    res = []
    for r in arr:
        lo, hi = r
        if fn(lo) == yes and fn(hi - 1) == yes:
            res.append(r)
        elif fn(lo) != yes and fn(hi - 1) != yes:
            continue
        else:
            nlo, nhi = bin_search(lo, hi, fn, yes)
            res.append((nlo, nhi))
    return res

data.reverse()
accs = [(2026, 2027)]
for i, r in enumerate(data):
    r = r.replace("acc = ", "")
    if 'if' in r:
        [val, cond] = r.split(' if ')
        [v1, op, v2] = val.split(' ')
        [c1, cop, c2] = cond.split(' ')
        assert(c1 == 'acc')
        sat = lambda value: value > int(c2) if cop == '>' else value < int(c2)
        if v1 == 'acc':
            assert(op == '+')
            tmp = [(a - int(v2), b - int(v2)) for a, b in accs]
        else:
            tmp = [(-1*(a - int(v1)) + 1, -1*(b - int(v1)) + 1) for a, b in accs]

        tmp = [minmax(r) for r in tmp]
        tmp = merge(tmp)
        tmp = satisfy(True, tmp, sat)
        accs = satisfy(False, accs, sat)
        accs = tmp + accs
        accs = [minmax(r) for r in accs]
        accs.sort()
        accs = merge(accs)
    else:
        [v1, op, v2] = r.split(' ')
        if v1 == 'acc':
            assert(op == '+')
            v2 = int(v2)
            accs = [(a - v2, b - v2) for a, b in accs]
        else:
            v1 = int(v1)
            accs = [(-1*(a - v1) + 1, -1*(b - v1) + 1) for a, b in accs]
        accs = [minmax(r) for r in accs]
        accs.sort()

print(sum([b - a for a, b in accs]))
