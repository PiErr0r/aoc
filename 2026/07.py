#!/snap/bin/pypy3
import sys
import math
from collections import Counter, deque, defaultdict
from z3 import *
D = sys.stdin.read().strip()

S = Solver()

def xv(name):
    return Real(f'X_{name}')
def yv(name):
    return Real(f'Y_{name}')


for line in D.splitlines():
    S.push()
    if 'is at' in line:
        name = line.split()[0]
        pos = line.split()[-1]
        x,y = pos.split(',')
        x,y = int(x),int(y)
        S.add(xv(name) == x)
        S.add(yv(name) == y)
    elif 'from' in line:
        W = line.split()
        name1 = W[0]
        name2 = W[-1]
        dpos = W[2]
        dx,dy = dpos.split(',')
        dx,dy = int(dx),int(dy)
        S.add(xv(name1) == xv(name2) + dx)
        S.add(yv(name1) == yv(name2) + dy)
    elif 'between' in line:
        W = line.split()
        name1 = W[0]
        name2 = W[3]
        name3 = W[-1]
        assert len({name1,name2,name3}) == 3
        S.add(xv(name1)*2 == xv(name2)+xv(name3))
        S.add(yv(name1)*2 == yv(name2)+yv(name3))
    else:
        assert False
    if S.check() == unsat:
        S.pop()
        print(f'BAD {line}')
    else:
        pass
    #print(line,S.check())

print(S.check())
M = S.model()
print(f"{M[xv('SHOVEL')]},{M[yv('SHOVEL')]}")
print(f"{M[xv('X')]},{M[yv('X')]}")
