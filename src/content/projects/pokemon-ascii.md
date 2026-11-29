---
title: 'Pokémon ASCII'
date: '2024-06-21'
context: 'PRG1203 Object Oriented Programming Fundamentals · Team of 5'
summary: 'A command-line, Pokémon-like game built for an assignment that asked for something like Pokémon Ga-Olé, with quick-time-event combat. I wanted to go further, so I added exploration in the style of the traditional Pokémon games, where you move around the map with WASD, instead of just printing ASCII art and text on screen.'
tags: ['Java']
links:
  - label: 'Video'
    url: 'https://www.youtube.com/watch?v=WbBMcOmI7pU'
  - label: 'Code'
    url: 'https://github.com/Spimy/pokemon-ascii'
---

## Mission briefing

The assignment asked for a command-line game like Pokémon Ga-Olé: pick your Pokémon, battle with quick-time events, and that's it. I wanted it to feel more like the traditional games, so Pokémon ASCII also has an overworld you walk around with WASD. Tall grass starts wild battles, the store sells Poké Balls and the Hospital Centre heals your team. Battles keep the quick-time events: tap to charge an attack, pick a side to dodge, and time your Poké Ball selection.

It was written by hand, against a deadline, before I had started using AI coding tools. A lot of it went beyond what the course covered: generics, threads and a terminal library to build a small game engine on. With more experience since then, I went back over the code to see how it held up. This write-up covers what held up, what the review turned up, and which choices I would still make today.

## Field notes

- **A double-buffered renderer.** Each frame is written into a buffer and compared with the last one, so that only the cells that changed need redrawing, instead of clearing and reprinting the whole terminal.
- **Quick-time events on one base class.** Attacking, dodging, catching and picking a Pokémon all extend a generic `QuickTimeEvent`, so each event only has to describe its own input.
- **Enums that carry data.** Each Poké Ball knows its name and catch rate, each map knows its file and door character, and each type knows its weaknesses.
- **One save system.** A single abstract save handler loads and writes CSV files. The inventory, the owned Pokémon and the scoreboard each only say how to read and write a row.
- **Damage from the real games.** The damage formula is adapted from Gen 1, with type effectiveness, critical hits and level scaling.

## What I'd change

- **The renderer redrew everything.** To keep the change check fast, it compared cells by reference instead of by value. But every map cell became a new `String` each frame, and so did every coloured border cell, so every cell always counted as changed. Every cell was rewritten every frame, each with its own cursor move and flush, in a loop with no frame limit. Today I would store cells as a small value type, compare by value, write each frame in one go and cap the frame rate. I would also measure before calling something optimised.
- **Game logic read from the screen.** Walls, doors, grass and the store all worked by reading characters back out of the render buffer. Changing maps meant waiting for the new map to be drawn first, which is why there is a one-second `Thread.sleep` with a comment saying it lets the buffer update. The logic should run on the map data, which was already loaded as plain text, and the renderer should only draw it.
- **Two threads shared everything.** This was my first time writing multithreaded code. One thread read keys and moved the player while the main thread ran the game loop and rendered, and both touched the same state. It worked most of the time, but a key pressed at the wrong moment could be missed, the player could briefly stand inside a wall, and each quick-time event kept a CPU core at 100% while it waited for input. Today I wouldn't use a second thread at all: a single game loop that checks for input without blocking, then updates and renders, can't have race conditions in the first place.

## What I'd keep

- **Plain CSV saves.** A database or a JSON library would have been overkill for one player's inventory and a top-5 scoreboard, and CSV kept the saves easy to read and debug.
- **Battles as scrolling text.** The overworld uses the renderer, but battles just print line by line. A proper battle screen would have needed ASCII art for every Pokémon, layout to position each side, and animation sequences for attacks, dodges and catches, all on top of a second UI system. Two styles of output is not elegant, but it put the time into battle mechanics instead.
- **Raw terminal input.** I used JLine only for keypresses and wrote the rendering myself instead of using a terminal UI framework. That is where the renderer's problems came from, and also why I understand them now.
- **Selections that reward anticipation.** When choosing a Pokémon or a Poké Ball, the options cycle on screen and you press Enter to stop on one. The loop moves to the next option before it checks for the keypress, so pressing on one option selects the one after it. You could call that a bug, because what you see isn't what you get. But the cycle is predictable, so it also plays like leading a moving target: you learn the rhythm and press just before the option you want comes round. I'm happy with it as a timing challenge. If I wanted the selection to match the screen, checking for the key before moving on would do it.

## What I learned

Most of these come down to the same ideas I now apply in the projects I build. Keep logic separate from what is shown on screen. Give shared state one owner. And check that an optimisation actually works before trusting it.

## Squad

There were five of us. I designed the game engine and wrote most of the code, including the renderer, exploration, battles and the save system. When I needed help with something, I went to the team for input before implementing it. [Justin](https://www.linkedin.com/in/justinyongww?utm_source=spimy.dev) designed the maps for the Pokémon Centre, Hospital Centre, store and overworld. [Lai](https://www.linkedin.com/in/lai-yung-wei-a5110a2a6/?utm_source=spimy.dev) built the first version of the quick-time events and the input handling, and taught me about `volatile` along the way. [Joshua](https://www.linkedin.com/in/joshuabonham03?utm_source=spimy.dev) and [Marcus](https://github.com/Marcus0928?utm_source=spimy.dev) started the `Pokemon` class and the Pokémon types.
