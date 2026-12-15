/**
 * Dijkstra's is very very close to BFS.
 * Only real difference is that instead of checking whether it's been visited, you check if it's new cost is better than current best.
 */

import { MinPriorityQueue } from '@datastructures-js/priority-queue'
import { data } from './input.js'

const parseGrid = str => {
  const atlas = new Map()
  const start = {}
  const end = {}
  const rows = str.split('\n').length
  const cols = str.split('\n')[0].length

  str.split('\n').forEach((row, r) => {
    row.split('').forEach((char, c) => {
      atlas.set(`${r},${c}`, char)
      if (char === 'S') {
        start.r = r
        start.c = c
      }
      if (char === 'E') {
        end.r = r
        end.c = c
      }
    })
  })

  return { atlas, start, end, rows, cols }
}

const solve = rawString => {
  const { atlas, start, end, rows, cols } = parseGrid(rawString)

  //   return { start, end }

  const distances = new Map()

  const queue = new MinPriorityQueue(a => a.distance)

  // Since we are representing [r,c], east will be [0,1]

  // E, S, W, N
  const directions = ['0,1', '1,0', '0,-1', '-1,0']

  queue.enqueue({
    distance: 0,
    state: `${start.r},${start.c};0,1`
  })

  let timesReached = 0

  while (!queue.isEmpty()) {
    const { distance, state } = queue.pop()
    const [pos, dir] = state.split(';')

    if (distance > (distances.get(state) || Infinity)) continue

    // Neighbors: you can continue going straight (if unobstructed), or you can turn either direction
    const dirIndex = directions.indexOf(dir)
    const posNums = pos.split(',').map(Number)
    const dirNums = dir.split(',').map(Number)
    const newPos = { r: posNums[0] + dirNums[0], c: posNums[1] + dirNums[1] }
    const leftTurn = directions[(dirIndex - 1 + 4) % 4]
    const rightTurn = directions[(dirIndex + 1) % 4]

    // Check for end goal
    if (posNums[0] === end.r && posNums[1] === end.c) {
      timesReached++
      console.log('Dijkstra out!', timesReached)
      //   return distance
    }

    const neighbors = [
      { state: `${pos};${leftTurn}`, distance: distance + 1000 },
      { state: `${pos};${rightTurn}`, distance: distance + 1000 }
    ]

    const newChar = atlas.get(`${newPos.r},${newPos.c}`)
    if (newChar !== undefined && newChar !== '#') {
      neighbors.push({
        state: `${newPos.r},${newPos.c};${dir}`,
        distance: distance + 1
      })
    }

    neighbors.forEach(neighbor => {
      const newCost = neighbor.distance + distance
      if (newCost < (distances.get(neighbor.state) ?? Infinity)) {
        distances.set(neighbor.state, newCost)
        queue.enqueue(neighbor)
      }
    })
  }

  //   return atlas.get('1,1')
  return timesReached
}

const exampleRaw = `###############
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
###############`

// Yessss much better
console.log(solve(exampleRaw))

// const ds = [
//   [1, 0],
//   [-1, 0],
//   [0, 1],
//   [0, -1]
// ]
// const neighbors = ds
//   .map(([dr, dc]) => {
//     const [r, c] = state.split(',').map(Number)
//     return [r + dr, c + dc]
//   })
//   .filter(([r, c]) => {
//     return r >= 0 && c >= 0 && r < rows && c < cols
//   })
//   .filter(([r, c]) => {
//     const char = atlas.get(`${r},${c}`)
//     return char !== '#'
//   })
