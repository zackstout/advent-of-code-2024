import { data } from './input.js'

const test = `Register A: 729
Register B: 0
Register C: 0

Program: 0,1,5,4,3,0`

function runProgram (regs, prog) {
  let ptr = 0

  const output = []

  //   Program: 2,4,1,6,7,5,4,6,1,4,5,5,0,3,3,0`;

  const instructions = {
    0: combo => {
      const div = Math.pow(2, combo)
      regs[0] = Math.floor(regs[0] / div)
    },
    1: lit => {
      regs[1] = regs[1] ^ lit
    },
    2: combo => {
      regs[1] = combo % 8
    },
    3: lit => {
      if (regs[0] === 0) return
      return lit
    },
    4: () => {
      regs[1] = regs[1] ^ regs[2]
    },
    5: combo => {
      output.push(combo % 8)
    },
    6: combo => {
      const div = Math.pow(2, combo)
      regs[1] = Math.floor(regs[0] / div)
    },
    7: combo => {
      const div = Math.pow(2, combo)
      regs[2] = Math.floor(regs[0] / div)
    }
  }

  while (prog.length > 0) {
    const inst = prog[ptr]
    const operand = prog[ptr + 1]

    if (isNaN(inst)) break

    let op = parseInt(operand)

    if (![1, 3].includes(parseInt(inst))) {
      // need "combo" operand
      const idx = [4, 5, 6].indexOf(operand)
      if (idx > -1) {
        op = regs[idx]
      }
    }

    const fn = instructions[inst]
    const jmp = fn(op)
    if (!isNaN(jmp)) {
      ptr = jmp
    } else {
      ptr += 2
    }
  }

  return output.join(',')
}

const partOne = () => {
  let [regs, prog] = data.split('\n\n')
  regs = regs
    .split('\n')
    .map(x => x.match(/\d+/g))
    .map(Number)
  prog = prog.split(': ')[1].split(',').map(Number)

  return runProgram(regs, prog)
}

const test2 = `Register A: 2024
Register B: 0
Register C: 0

Program: 0,3,5,4,3,0`

const partTwo = () => {
  let initialA = 0

  // initialA = 16535126

  let n = 1
  while (n <= 16) {
    initialA += Math.pow(8, n)
    n++
  }

  let [regs, prog] = data.split('\n\n')
  regs = regs
    .split('\n')
    .map(x => x.match(/\d+/g))
    .map(Number)
  prog = prog.split(': ')[1].split(',').map(Number)
  const progStr = prog.join(',')

  //   return prog.length;

  let times = 0

  while (true) {
    const regsCopy = [initialA, ...regs.slice(1)]
    const progCopy = [...prog]

    times++

    if (initialA % 100_000 === 0) console.log('initA', initialA)

    const output = runProgram(regsCopy, progCopy)
    // console.log('output for', initialA, 'is', output)

    if (output === progStr) {
      break
    }

    if (output.slice(0, 12) === progStr.slice(0, 12)) {
      console.log('val', initialA, output.length)
    }

    initialA++
  }

  return initialA

  //   return runProgram(regsCopy, progCopy);
}

console.time('solution')
console.log('Result: ', partTwo())
console.timeEnd('solution')

// Oooooh duh it's counting commas lol
// last 15: 16535126
// first 17: 17187049

function getBfromA (x) {
  let mod8 = x % 8
  let b = Math.pow(2, mod8 ^ 6)
  let res = Math.floor(x / b)
  res = res ^ b
  res = res ^ 4
  res = res % 8
  return { res, remain: Math.floor(x / 8) }
}

for (let i = 0; i < 20; i++) {
  console.log('b from', i, 'is', getBfromA(i))
}

// Well.... here's at least something...
// As initialA increases from 0, we'll pass through 8 values that make a single digit output,
// 64 values that make a double digit output,
// Math.pow(8,3) values that make a triple digit, and so on...
// So we can determine where to start looking for 16 digit outputs...
// Probably still going to take way too long... but we can try
