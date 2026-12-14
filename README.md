# Advent of Code 2024

[Advent of Code](https://www.adventofcode.com/2024) is a yearly set of increasingly challenging DSA-flavored problems. It is very fun and I look forward to it every year.

All of my solutions (and written reflections below) are hand-crafted, without the use of AI-generative tools. However, I do sometimes use these tools to help me understand unfamiliar algorithms.

Here are my solutions from previous years:

- [2026](https://github.com/zackstout/advent-of-code-2026)
- [2025](https://github.com/zackstout/aoc-2025)
- [2023](https://github.com/zackstout/aoc-2023)
- [2022](https://github.com/zackstout/Advent-of-Code-2022)
- [2019](https://github.com/zackstout/aoc-2019)
- [2018](https://github.com/zackstout/advent-of-code-2018)

---

## Day 1

### Problem

Perform some comparisons between two lists.

#### Part 1

Find the "difference" between them: the accumulated sum of all the differences between pairs in the sorted lists.

#### Part 2

Find the amount of times each item in one list appears in the other.

### Sample Input

```text
3   4
4   3
2   5
1   3
3   9
3   3
...
```

### Approach

Straightforward computation and application of a frequency counter.

---

## Day 2

### Problem

Analyze each list of numbers and determine whether it's "safe": it is monotonic, and only ever "jumps" by a value between 1 and 3, inclusive.

#### Part 1

As stated above.

#### Part 2

Now you are free to remove a single number from each list.

### Sample Input

```text
7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9
...
```

### Approach

Straightforward computation.

---

## Day 3

### Problem

We must scan through some "corrupted memory" to perform only the necessary instructions.

#### Part 1

Only perform the `mul(${x},${y})` instructions.

#### Part 2

Respect the `do` and `do_not` instructions (the most recent before each `mul` instruction).

### Sample Input

```text
xmul(2,4)%&mul[3,7]!@^do_not_mul(5,5)+mul(32,64]then(mul(11,8)mul(8,5))...
```

### Approach

We use regular expressions to process the string in order from start to finish.

---

## Day 4

### Problem

Perform a "word search".

#### Part 1

Find all contiguous instances of "XMAS", like a traditional word search.

#### Part 2

Find all instances of two crossed "MAS" strings.

### Sample Input

```text
MMMSXXMASM
MSAMXMSMSA
AMXSXMAAMM
MSAMASMSMX
XMASAMXAMM
XXAMMXXAMA
SMSMSASXSS
SAXAMASAAA
MAMMMXMMMM
MXMXAXMASX
```

### Approach

---

## Day 5

### Problem

We are given two lists: a list of rules about item precedence, and a list of lists of items that must be checked for validity. A list of items is valid if all its items are in the proper order (according to the rules from the first list).

#### Part 1

Find the middle item in each properly-ordered list.

#### Part 2

Do the same after properly ordering all lists that were not in the right order.

### Sample Input

```text
47|53
97|13
97|61
97|47
...

75,47,61,53,29
97,61,53,29,13
75,29,13
...
```

### Approach

---

## Day 6

### Problem

We are given a grid with some obstructions ("#") and a guard ("^"). The guard will move straight until hitting an obstruction, at which point it will turn to the right and continue.

#### Part 1

How many spaces does the guard pass through before leaving the grid?

#### Part 2

How many spaces are such that placing an obstruction there would cause the guard to become caught in a loop?

### Sample Input

```text
....#.....
.........#
..........
..#.......
.......#..
..........
.#..^.....
........#.
#.........
......#...
```

### Approach

---

## Day 7

### Problem

Given a list of "equations", determine which could be made true by inserting certain operators between the values after the colon (which represents an "=" sign).

#### Part 1

The allowed operations are `*` and `+`, evaluated left to right.

#### Part 2

Also allow the operation `||`, which concatenates numbers, so that `12 || 345` is `12345`.

### Sample Input

```text
190: 10 19
3267: 81 40 27
83: 17 5
156: 15 6
7290: 6 8 6 15
...
```

### Approach

---

## Day 8

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
............
........0...
.....0......
.......0....
....0.......
......A.....
............
............
........A...
.........A..
............
............
```

### Approach

---

## Day 9

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
2333133121414131402...
```

### Approach

---

## Day 10

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
0123
1234
8765
9876
```

### Approach

---

## Day 11

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
0 1 10 99 999
```

### Approach

---

## Day 12

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
AAAA
BBCD
BBCC
EEEC
```

### Approach

---

## Day 13

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
Button A: X+94, Y+34
Button B: X+22, Y+67
Prize: X=8400, Y=5400

Button A: X+26, Y+66
Button B: X+67, Y+21
Prize: X=12748, Y=12176
...
```

### Approach

---

## Day 14

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
p=0,4 v=3,-3
p=6,3 v=-1,-3
p=10,3 v=-1,2
p=2,0 v=2,-1
p=0,0 v=1,3
...
```

### Approach

---

## Day 15

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
##########
#..O..O.O#
#......O.#
#.OO..O.O#
#..O@..O.#
#O#..O...#
#O..O..O.#
#.OO.O.OO#
#....O...#
##########

<vv>^<v^>v>^vv^v>v<>v^v<v<^vv<<<^><<><>>v<vv...
```

### Approach

---

## Day 16

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
###############
#.......#....E#
#.#.###.#.###.#
#.....#.#...#.#
#.###.#####.#.#
#.#.#.......#.#
#.#.#####.###.#
#...........#.#
###.#.#####.#.#
#...#.....#.#.#
#.#.#.###.#.#.#
#.....#...#.#.#
#.###.#.#.#.#.#
#S..#.....#...#
###############
```

### Approach

---

## Day 17

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
Register A: 729
Register B: 0
Register C: 0

Program: 0,1,5,4,3,0
```

### Approach

---

## Day 18

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
5,4
4,2
4,5
3,0
2,1
6,3
...
```

### Approach

---

## Day 19

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
r, wr, b, g, bwu, rb, gb, br

brwrr
bggr
gbbr
rrbgbr
...
```

### Approach

---

## Day 20

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
###############
#...#...#.....#
#.#.#.#.#.###.#
#S#...#.#.#...#
#######.#.#.###
#######.#.#...#
#######.#.###.#
###..E#...#...#
###.#######.###
#...###...#...#
#.#####.#.###.#
#.#...#.#.#...#
#.#.#.#.#.#.###
#...#...#...###
###############
```

### Approach

---

## Day 21

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
029A
980A
179A
456A
379A
```

### Approach

---

## Day 22

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
1
10
100
2024
...
```

### Approach

---

## Day 23

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
kh-tc
qp-kh
de-cg
ka-co
yn-aq
...
```

### Approach

---

## Day 24

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
x00: 1
x01: 1
x02: 1
y00: 0
y01: 1
y02: 0

x00 AND y00 -> z00
x01 XOR y01 -> z01
x02 OR y02 -> z02
...
```

### Approach

---

## Day 25

### Problem

#### Part 1

#### Part 2

### Sample Input

```text
.....
.....
.#...
##...
###.#
###.#
#####

#####
##.##
.#.#.
...#.
.....
.....
.....

...
```

### Approach
