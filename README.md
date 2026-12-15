# Advent of Code 2024

[Advent of Code](https://www.adventofcode.com/2024) is a yearly set of increasingly challenging DSA-flavored problems. It is very fun and I look forward to it every year.

All of my solutions (and written reflections below) are hand-crafted, without the use of AI-generative tools. However, I do sometimes use these tools to help me understand unfamiliar algorithms.

Here are my solutions from other years:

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

Pretty straightforward to count the required patterns.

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

For Part 1, it's simple to check each list against each rule and diqualify the invalid ones.

For Part 2, we use topological sorting to ensure that the list is in proper order.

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

Both are pretty straightforward simulation problems. For Part 2, we keep track of every position+direction combo that has been visited, so we know when a loop is formed.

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

We use binary (and ternary) numbers to represent all possible combinations of operators, and iterate through them to test each one.

(For instance, if there are four numbers to be operated on, there will be three operations to fill in, and so 2^3 possible ways of doing so with 2 operations, and 3^3 with 3 operations.)

---

## Day 8

### Problem

We are given a grid with beacons, each emitting at a different frequency (represented by its letter). Each pair of beacons at the same frequency creates a pair of "antinodes" (by extending their difference vector in either direction). Some antinodes will lie off the grid.

#### Part 1

Count the number of unique positions occupied by some antinode.

#### Part 2

Do the same, but this time, antinodes extend out along the entire line determined by the pair of points.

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

Pretty straightforward to generate all of the antinodes (from each pair of alike beacon) and count those that land within the grid.

---

## Day 9

### Problem

We are given a string (a "disk map") that represents chunks of data within a space, where every other number in the string represents the size of a chunk, and the intermediate numbers represent the size of empty "breaks" between each chunk.

So, `12345` represents `0..111....22222`.

#### Part 1

Simulate a process where the rightmost data-bit is moved to the leftmost available empty space, until a complete block is formed (with no internal empty space).

#### Part 2

Simulate a process where the rightmost data CHUNK is moved to the leftmost available empty space, until nothing can be moved.

### Sample Input

```text
2333133121414131402...
```

### Approach

A pretty thorny simulation problem.

---

## Day 10

### Problem

We are given a grid that represents a topographic map of a hiking region. Valid hiking trails start at 1, end at 9, and increase by 1 each step, and can only move up/down/left/right.

#### Part 1

Determine the accumulated score of each trailhead, where *score* is determined by number of reachable "9" nodes.

#### Part 2

Determine the accumulated rating of each trailhead, where *rating* is determined by total number of trails that begin there.

### Sample Input

```text
0123
1234
8765
9876
```

### Approach

We BFS out from every starting `0`, and keep track of how many `9`s we can reach.

In Part 1, we use a `Set` based on the position of the `9` (so as to ignore duplicates).

In Part 2, we increment a counter for every `9` we reach, no matter if it's at an already-reached position.

---

## Day 11

### Problem

Simulate (or otherwise shortcut) an arcane process involving "stones" -- lists of numbers that transform into ever larger lists of numbers.

#### Part 1

#### Part 2

### Sample Input

```text
0 1 10 99 999
```

### Approach

For Part 1, straightforward simulation works fine.

For Part 2, we exploit the fact that the order of the list is irrelevant, and we can operate purely on frequency counts.

---

## Day 12

### Problem

We are given a "garden map" which shows different regions occupied by different types of plants.

#### Part 1

Compute the area and perimeter of each region.

#### Part 2

Also compute the number of total sides needed for each region (not just its naive perimeter).

### Sample Input

```text
AAAA
BBCD
BBCC
EEEC
```

### Approach

We use DFS to split the grid into regions and compute their areas. Then we compare each node in each region with its surrounding nodes to count the perimeter.

For the Part 2 *perimeter*, we count the number of corners present in the region.

---

## Day 13

### Problem

Given a list of prize machines, each of which consists of two buttons you can press, and the goal, determine how many are such that you can reach the goal by some combination of button presses.

#### Part 1

What is the minimum number of button presses required to win all winnable prizes?

#### Part 2

The prize goal positions are shifted `10000000000000` outward in each of the x and y directions.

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

We exploit Cramer's rule to solve each system of linear equations quickly.

---

## Day 14

### Problem

We are given a list of positions and velocities of various "robots".

#### Part 1

Determine how many robots are in each quadrant of the grid (of size 101x103) after 100 steps.

#### Part 2

Determine how many steps are required before the robots arrange themselves into the shape of a Christmas tree (!!).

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

Pretty straightforward simulation.

For Part 2, the trick we relied on was checking when a sufficient number of particles had aligned themselves on shared vertical or horizontal lines.

---

## Day 15

### Problem

We are given a grid representing a robot ("@"), walls ("#"), and boxes ("O"). We are also given a sequence of up/down/left/right moves. The robot will make each move if possible; it will push boxes as it goes, and if it or a box would hit a wall, it doesn't move.

#### Part 1

Determine the positions of all the boxes after the robot completes its move sequence.

#### Part 2

Do the same as above, but this time, everything in the map except the robot is twice as wide. (So now, a box can push two boxes, in a triangle formation.)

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

We are given a grid with a start position ("S"), an end position ("E"), and a series of walls ("#") and empty halls ("."). Moving a step costs 1, but turning costs 1000.

#### Part 1

Find the path from start to end with least cost.

#### Part 2

Determine how many tiles belong to at least one best path through the grid.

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

Used Dijkstra's, probably not in the most efficient way. Good candidate to revisit. (Yes, we did, it was satisfying; see `16/solution_better.js`).

---

## Day 17

### Problem

We are given instructions for an interpreter that should have three registers and respect eight possible operations. It will receive a "program" (list of operations and operands) that we must evaluate to find its output.

#### Part 1

Find the program's output.

#### Part 2

Find the smallest value that register A can be initiailized to such that the program outputs an exact copy of itself (!!).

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

We are given a list of positions that will become "corrupted", in the order that they will do so. Corrupted positions become obstacles in a grid.

#### Part 1

After 1024 steps of corruption, what is the length of the shortest path through the maze?

#### Part 2

Determine which is the first instance of corruption that will cause the endpoint to be unreachable from the start.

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

Part 1 is straightforward BFS (after populating the obstacles).

Part 2 is basically enclosing Part 1 in a `while` loop.

---

## Day 19

### Problem

We are given a list of available patterns, and a list of target strings. (And this problem has an onsen theme!)

#### Part 1

Determine how many of the target strings are creatable using some combination of the pattern strings.

#### Part 2

Add up the accumulated number of ways you can make each target string.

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

Some unholy combination of recursion and dynamic programming.

---

## Day 20

### Problem

We are given a grid with a start ("S"), an end ("E"), walls ("#") and empty hallways ("."). We are allowed to "cheat" once, by passing through a wall.

#### Part 1

Determine how many "cheats" would result in saving at least 100 steps.

#### Part 2

Same as before, but this time, we're allowed to "cheat" with a single sequence of steps up to 20 long.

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

For Part 1, we start by flood filling from the end node, to determine the initial cost of each node (how far it is from the end). Then we can let each node "hop" once in each direction, and compare its cost to the new cost it would have if it took that path instead.

For Part 2 we use basically the same approach, but we iterate over all nodes reachable within 20 steps, instead of just the 4 "hops" considered in part 1.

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

We are given a list of connections between nodes.

#### Part 1

Determine how many of the sets of three inter-connected nodes (all connected to each other) contain a node starting with 't'.

#### Part 2

Determine the largest set of nodes that are all connected to each other.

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

For Part 1 we brute force it.

For Part 2 we use Bron-Kerbosch to find all maximal cliques.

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

We are given a list of "locks" and "keys" represented as grids of "#" and ".".

#### Part 1

Determine how many pairs of locks and keys are such that none of their columns overlap if they were placed one atop the other.

#### Part 2

Submit all the stars, baby! ⭐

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
