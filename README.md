# Physics: A Field Guide

An interactive physics textbook, from high school mechanics to graduate topics. It has 78 chapters with
simulations, worked examples, exercises that check your answer, and notes on how the ideas were discovered.

## Run it

```bash
npm ci
```
```bash
npm run dev
```

Then open http://localhost:3000.

## Check it

```bash
npm run content:qa
```
```bash
npm run lint
```
```bash
npm run build
```

`STATIC_EXPORT=1 npm run build` makes a static site for Cloudflare Pages in `.next-export`. It also
replaces the normal build, so run `npm run build` again before `npm run start`.

## Where things are

- `src/app/<track>/<chapter>/page.tsx`: the chapters
- `src/components/sims`: the simulations
- `src/components/textbook`: definitions, equations, exercises and other building blocks
- `src/lib/curriculum.ts`: the chapter list used by the menu and the home page

## Writing an exercise

`InteractiveProblem` compares the reader's number with `answer`. `tolerance` is a fraction, so `0.02` means
within 2%. If the exercise has several parts, set `ask` to say which number belongs in the box. `problemText`
goes only to the AI tutor, so readers never see it.
