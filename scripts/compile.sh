#!/bin/bash

find src -name "*.js" -exec rm -f {} \;
find src -name "*.cjs" -exec rm -f {} \;

pnpm exec tsc ./src/workers/atomWorker.ts;

mv src/workers/atomWorker.js src/workers/atomWorker.notjs;

find src -name "*.js" -exec rm -f {} \;

mv src/workers/atomWorker.notjs src/workers/atomWorker.cjs