/**
 * Robot Maze game lab (/python/labs/robot-maze/). Learners steer a robot with
 * real Python; the robot API is injected as a prelude before their code runs
 * (see buildPrelude). Grid: '#' wall, '.' floor, 'S' start, 'G' goal.
 * Every level here is checked by scripts/check-python-lessons.mjs: its solution must win.
 */
export type Dir = 'N' | 'E' | 'S' | 'W';
export interface RobotLevel {
  n: number;
  title: string;
  concept: string;
  goal: string;
  grid: string[];
  dir: Dir;
  starter: string;
  hint: string;
  solution: string;
  /** Level 4: the corridor length changes every run, so counting moves cannot win. */
  randomCorridor?: [number, number];
}

export const ROBOT_LEVELS: RobotLevel[] = [
  {
    n: 1, title: 'First steps', concept: 'Calling a function',
    goal: 'Move the robot four squares to the flag.',
    grid: ['#######', '#S...G#', '#######'], dir: 'E',
    starter: 'move()\n', hint: 'Each move() goes one square forward. You need four of them.',
    solution: 'move()\nmove()\nmove()\nmove()',
  },
  {
    n: 2, title: 'Turn the corner', concept: 'Order of instructions',
    goal: 'Go along the top, then turn right and go down to the flag.',
    grid: ['######', '#S..##', '###.##', '###.##', '###G##', '######'], dir: 'E',
    starter: 'move()\nmove()\n# turn, then keep going\n', hint: 'After two moves the robot is above the corridor. turn_right() points it down.',
    solution: 'move()\nmove()\nturn_right()\nmove()\nmove()\nmove()',
  },
  {
    n: 3, title: 'The staircase', concept: 'for loops',
    goal: 'Walk down the stairs. The same four steps repeat, so use a for loop instead of copying lines.',
    grid: ['#######', '#S#####', '#..####', '##..###', '###..##', '####G##', '#######'], dir: 'S',
    starter: 'for step in range(4):\n    move()\n    # finish the pattern: left, move, right\n', hint: 'Inside the loop: move(), turn_left(), move(), turn_right().',
    solution: 'for step in range(4):\n    move()\n    turn_left()\n    move()\n    turn_right()',
  },
  {
    n: 4, title: 'The endless corridor', concept: 'while loops',
    goal: 'The corridor is a different length every run, so counting moves will not work. Keep moving until the robot reaches the flag.',
    grid: ['#############', '#S.........G#', '#############'], dir: 'E', randomCorridor: [6, 14],
    starter: '# Counting will not work: the length changes every run.\n# Hint: at_goal() is True when the robot is on the flag.\nmove()\n', hint: 'while not at_goal():\n    move()',
    solution: 'while not at_goal():\n    move()',
  },
  {
    n: 5, title: 'The spiral', concept: 'if / else inside a loop',
    goal: 'Write one rule that solves the whole maze: if the way ahead is clear, move; otherwise turn left.',
    grid: ['#########', '#G......#', '#######.#', '#S......#', '#########'], dir: 'E',
    starter: 'while not at_goal():\n    if front_is_clear():\n        move()\n    else:\n        pass  # what should the robot do at a wall?\n',
    hint: 'Replace pass with turn_left().',
    solution: 'while not at_goal():\n    if front_is_clear():\n        move()\n    else:\n        turn_left()',
  },
];

/** The grid for one run (level 4 gets a fresh corridor length). */
export function gridFor(level: RobotLevel, rand = Math.random): string[] {
  if (!level.randomCorridor) return level.grid;
  const [lo, hi] = level.randomCorridor;
  const len = lo + Math.floor(rand() * (hi - lo + 1));
  const wall = '#'.repeat(len + 3);
  return [wall, `#S${'.'.repeat(len - 1)}G#`, wall];
}

/** Python that defines move(), turn_left(), turn_right(), front_is_clear(), at_goal() and __lab__(). */
export function buildPrelude(grid: string[], dir: Dir): string {
  return `
class RobotCrash(Exception):
    pass

class _Robot:
    D = [(0, -1), (1, 0), (0, 1), (-1, 0)]
    def __init__(self, grid, d):
        self.grid = grid
        self.d = d
        self.acts = []
        self.calls = 0
        self.crash = None
        for y, row in enumerate(grid):
            for x, c in enumerate(row):
                if c == "S": self.x, self.y = x, y
                if c == "G": self.goal = (x, y)
    @property
    def won(self):
        return (self.x, self.y) == self.goal
    def tick(self):
        self.calls += 1
        if self.calls > 2000:
            raise RuntimeError("The robot is stuck: over 2,000 commands. Is a loop running forever without moving?")
    def ahead(self):
        dx, dy = self.D[self.d]
        return self.x + dx, self.y + dy
    def clear(self):
        self.tick()
        x, y = self.ahead()
        return self.grid[y][x] != "#"
    def move(self):
        self.tick()
        if self.won: return
        x, y = self.ahead()
        if self.grid[y][x] == "#":
            self.crash = "wall"
            self.acts.append("X")
            raise RobotCrash("The robot hit a wall. Check the direction it is facing before move().")
        self.x, self.y = x, y
        self.acts.append("F")
    def turn(self, step):
        self.tick()
        if self.won: return
        self.d = (self.d + step) % 4
        self.acts.append("L" if step == 3 else "R")

__robot = _Robot(${JSON.stringify(grid)}, ${'NESW'.indexOf(dir)})
def move(): __robot.move()
def turn_left(): __robot.turn(3)
def turn_right(): __robot.turn(1)
def front_is_clear(): return __robot.clear()
def at_goal():
    __robot.tick()
    return __robot.won
def __lab__():
    return {"actions": __robot.acts, "won": __robot.won, "crash": __robot.crash}
`;
}
