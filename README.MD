# Brownian Motion Simulation using Multi-Threading

This project implements a simulation of the random walk process (Brownian motion) of $K$ impurity atoms within an $N$-cell one-dimensional crystal. The primary goal is to investigate the impact of **shared memory synchronization** on the correctness and performance of a concurrent program.

The simulation utilizes the **Node.js `worker_threads`** architecture for parallel execution, where **each atom** is modeled by a **separate thread (Worker)**.

---

## Concept and Research Objectives

The system models the simultaneous movement of atoms and uses **shared memory (`SharedArrayBuffer`)** to store the current distribution of particles across the crystal cells.

The project includes two versions of the simulation for comparative analysis:

- **Cells0 (Incorrect/Unsynchronized):** Uses **direct updates** to the shared array (`grid[i]++` or `grid[i]--`) without any synchronization mechanisms. This intentionally creates **Data Races**, which lead to the violation of the system invariant (the total number of atoms $K$ may change).
- **Cells1 (Correct/Synchronized):** Uses **atomic operations** (`Atomics.add`, `Atomics.sub`) to update the cell counters. This ensures **correctness** and guarantees that the total number of atoms remains unchanged ($K_{total} = K$).

### Research Focus

The core research task is to study the effect of lock granularity on performance:
In the **Cells1** version, the **finest granularity** of locking is used (at the individual array cell level via `Atomics`), which minimizes thread waiting, allowing particles to move maximally in parallel as long as they don't conflict over the same cell.

---

## Architecture and Technologies

| Component           | Technology / Pattern               | Purpose                                                                                                            |
| :------------------ | :--------------------------------- | :----------------------------------------------------------------------------------------------------------------- |
| **Parallelism**     | `Node.js worker_threads`           | Creates a dedicated thread (Worker) for each of the $K$ atoms.                                                     |
| **Shared Memory**   | `SharedArrayBuffer` & `Int32Array` | The shared `crystal` array storing particle distribution.                                                          |
| **Synchronization** | `Atomics` (`add`, `sub` methods)   | Ensures atomicity (indivisibility) of critical update operations in Cells1.                                        |
| **Movement Logic**  | **Strategy Pattern**               | Functional encapsulation of movement logic: `UnsynchronizedStrategy` (Cells0) and `SynchronizedStrategy` (Cells1). |

---

## Installation

To install the project, clone the repository and install dependencies using any package manager for nodejs.

```bash
git clone https://github.com/ODMyk/crystal-lab
cd lab-crystal
```

### Using pnpm

```bash
pnpm i
```

### Using npm

```bash
npm i
```

### Using yarn

```bash
yarn
```

## Compiling

For compiling the project (needed for node_workers to work) use the script `compile.sh` in the `scripts` directory

## Running

To run the project use script `run` from `package.json`

### Using pnpm

```bash
pnpm run run
```

### Using npm

```bash
npm run run
```

### Using yarn

```bash
yarn run
```

The program will prompt you to setup environment and then start the simulation
