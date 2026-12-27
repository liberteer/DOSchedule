# DOSchedule

**DOSchedule** is a DOS/ASCII-themed planner for your terminal. I designed **DOSchedule** to solve the problem of continuous switching between different apps, calendars, notes, etc.

![DOSchedule's main list: today's tasks, events and notes on one screen](promo%20images/DOSchedule%20screenshot%201%20-%20main%20task%20window.png)

**New in 1.2.0:** the All Tasks screen. Type `x` and press Enter to see every task in one list, even those without a date.

## Features

* **Everything on one screen.** Tasks, events, and notes sit together in one tidy list.
* **Keyboard only.** Because it's all about an easy-to-understand workflow.
* **Dates, in all the ways.** Tomorrow, >fri, 14.3.2026, 3/14/26, March 14, in 2 weeks, with live preview showing how your entry will be read.
* **Priorities and times.** With color tags, and times typed as 14:30 or 2pm.
* **Deadline tasks with sessions.** Because the deadline day isn't the work day.
* **All Tasks screen.** Type `x` and press Enter to see every task in one list. Tasks you add there need no date: give them one when you're ready.
* **Month and week calendars.** Plan your week and month, and see them at a glance.
* **Instantly find anything.** Results appear as you type. Capitals and accents don't matter.
* **Retro look.** Five color schemes paying homage to the classics, plus a Plain ASCII mode for terminals that can't draw the box characters.
* **Your notes stay yours.** DOSchedule saves your notes as Markdown text files. No account, no cloud, no tracking.
* **Free, and yours to edit.** Made for Windows; free and open source (MIT).

## Who is it for?

DOSchedule is for you if you…

* …**hate switching.** No browser tabs, no app windows and no phone.
* …**love retro design.** You remember (and miss!) DOS, Norton Commander, and Turbo Pascal.
* …**like bullet journaling** but want something faster than pen and paper, without the fiddly parts of a modern to-do app.
* …**care about your data.** Everything is plain text in a folder you control. There's no sign-up, and nothing is sent anywhere.

It's not for you if you want a phone app, reminders or alarms, or team features. DOSchedule runs on one computer (plus any folder you sync yourself). This means you're solely responsible for your data. Make backups. It's a healthy habit.

## Screenshots

The month calendar, with the highlighted day in full on the right:

![The month calendar](promo%20images/DOSchedule%20screenshot%202%20-%20monthly%20window.png)

The week view in the Light color scheme, with the Plain ASCII frame style:

![The week view, Light color scheme, Plain ASCII frames](promo%20images/DOSchedule%20screenshot%203%20-%20weekly%20view,%20light%20theme%20with%20ascii.png)

Find, in the Amber color scheme: results appear as you type.

![Find, Amber color scheme](promo%20images/DOSchedule%20screenshot%204%20-%20search%20window,%20amber%20theme%20with%20ascii.png)

## Get started

You need [Node.js](https://nodejs.org) 18 or newer (free). If Node.js is missing, `doschedule.cmd` says so and shows where to get it.

1. Download the latest version: under **Releases** on the right of the GitHub page, or with the green **Code** button, then **Download ZIP**. Unzip it anywhere.
2. Double-click `doschedule.cmd` on Windows or open a terminal in that folder and type `node doschedule.js`. 

<details>
<summary><b>Windows says "Unknown publisher"?</b></summary>

When you double-click `doschedule.cmd`, Windows may say "Windows protected your PC" or display a scary-looking security warning asking you if you want to run the software. It does that for any file from the internet that isn't digitally signed. Nothing is wrong with the file, you can read every line of it, and feel free to scan it with your antivirus, too! Either click **More info**, then **Run anyway**, or click **Run**, or start it from a terminal with `node doschedule.js`, which doesn't ask.
</details>

* **First start:** a welcome window says where your notes will be saved and lets you use that folder or choose another one. It asks only once.
* **Where are my notes?** In `C:\Users\<your name>\AppData\Roaming\DOSchedule` unless you chose another folder (type `%APPDATA%` in the Explorer address bar to find `Roaming`). To back up, copy that folder.
* **Updating:** download the new version and unzip it anywhere. You don't need to overwrite the previous files. Choice of notes folder is remembered. If you keep your notes in a `data` folder next to the program, copy that folder into the new one.


## Your first minute

Type at the bottom and press **Enter**:

| You type                    | You get                          |
|-----------------------------|----------------------------------|
| `x Buy ice cream`           | a task                           |
| `o Dentist tomorrow 14:30`  | an event, tomorrow at 14:30      |
| `- Ask Sam about the trip`  | a note                           |

Then: **Up / Down** select an entry and **Enter** on an empty line ticks it off. **Tab** switches between the main list, month calendar, week calendar and All Tasks. Typing `x` and pressing **Enter** opens All Tasks, too. **/** searches everything. **?** shows help. **F10** opens the options. **Ctrl+Q** quits.

## Top 10 tips

1. **Start with a symbol.** `x` for a task, `o` for an event, and `-` for a note. 
2. **Write the date.** There are many ways to do it, anywhere in the sentence, after the starting symbol. Without a date, the entry defaults to today (on the All Tasks screen, a task stays without a date).
3. **Use `!`, `!!` and `!!!` for what matters.** Most color schemes also show priority in color.
4. **Tick with Enter.** Done items sink to the bottom. Made a mistake? Press Enter again to un-tick it, **F2** to edit, **Del** to delete (it asks first).
5. **For deadlines, say when you'll work on it.** `x Write review >fri @wed @thu` puts the work on Wednesday and Thursday with the Friday deadline, and you tick each session separately.
6. **Tab moves you around.** Press Tab to see the month and week views and the All Tasks screen. If a message says "(not on today's list)", the entry was saved for another day.
7. **Can't find something? Press `/`.** Results appear as you type. Old and finished entries are included.
8. **Make it comfortable (F10).** Pick a color scheme, choose how many days of notes the main list shows, or switch to Plain ASCII.
9. **Back up your notes!** Copy the folder periodically. A folder in a cloud service helps too, but it's not a real backup: a deleted note is deleted everywhere. Use DOSchedule on one computer at a time, so two computers never change the same month at once. "Delete all data" can't be undone inside the program.
10. **Notes are plain text, not encrypted.** DOSchedule NEVER connects to the internet, but anyone who can open your computer or your synced folder can read your notes. Don't store passwords or bank details in it, and get the program only from its official page: https://github.com/liberteer/DOSchedule.

## Writing entries

| You type                      | Result                                                   |
|-------------------------------|----------------------------------------------------------|
| `x Buy ice cream`             | task                                                     |
| `o See the dentist 14.3.2026` | event on 14 March 2026                                   |
| `- check that website`        | note                                                     |
| `x!!! text`  `x!! text`  `x! text` | high / medium / low priority (red, yellow, green) |

A line above the command line shows **exactly how your entry will be read** before you press Enter. Ticked entries sink to the bottom, greyed out. Press Enter on a ticked entry to un-tick it.

**Dates** go anywhere in the text. No date means today (or the highlighted day on a calendar; on the All Tasks screen, a task is saved without a date):

```
tomorrow    >fri    in 3 days    in 2 weeks
14.3.2026   14.3.26   3/14/26   2026-03-14
march 14    mar 14th   14 march
```

A day of the week needs a `>` (or `@`) in front (`o Lunch >fri`), so ordinary words like "Sat" or "Sun" in your text stay text.

**Event times** work on events only: `o Dentist 14:30`, `o Dentist 14:30-15:30`, `o Call 2pm`, `o Lunch at 12:30`. Events are sorted by time, and events without a time come first.

**Symbols:** color emoji are not supported, because DOSchedule draws a DOS screen. They are ignored when you type or paste them, and shown as `?` if a notes file contains them. The classic DOS symbols work, for example ☺ ♥ ♪ ► ■: press **Windows key + .** and open the **Ω** (symbols) tab, or copy and paste them. Alt+number codes don't work in the terminal: Alt+3, for example, arrives as Ctrl+C and quits DOSchedule.

**Deadline tasks:** `>` is the deadline, `@` are the work days. Each work day is a separate session that you tick off by itself.

```
x!!! Write a review >fri @wed @thu       deadline Friday, work Wednesday and Thursday
x!!! Write a review >fri @2d             the 2 working days before the deadline
x Gym @mon,wed,fri                     no ">": the deadline is the last work day
```

It shows on the main list on each work day (`due Fri 16 Oct`) and from the deadline on (red when overdue). Ticking on a work day ticks that session; ticking the last session, or ticking on the deadline day, finishes the whole task. Deleting on a work day deletes that session; on the deadline day it deletes the whole task. 

To move a session, look at that day, press **F2**, press **Ctrl+W** to remove the day, type the new one (`@thu`) and press Enter.

## The screens

**Tab** goes main list, month, week, All Tasks (**Shift+Tab** goes back). Typing at the bottom adds an entry on all four.

* **Main list (today):** today's tasks, **overdue** tasks (date in red), deadline tasks on their work days, today's events, and notes from today and the last 7 days (you can change this in the options). Entries for other days are saved and shown on the calendars.
* **Month calendar:** weeks start on Monday. Arrows move the highlighted day, **PgUp / PgDn** change month, **Ctrl+T** jumps to today, **Enter** opens the day's list. Typing adds to the highlighted day.
* **Week calendar:** the highlighted day is a wide column with everything in full. Left / Right change day, Up / Down select an entry, **PgUp / PgDn** change week.
* **All Tasks:** every task, with or without a date. Type `x` alone and press **Enter** to open it from the main list or a calendar; **Esc** on an empty line goes back.
  * **No date needed:** a task you type here is saved without a date, unless you write one. It isn't shown on the main list or the calendars until it has a date. **F2** edits it, so you can add a date. **Ctrl+T** moves the selected task to today.
  * **Three views:** **Left / Right** switches between *By date*, *By priority* and *Done*. A task you tick stays at the bottom, under *Just done*, until you leave the screen.
  * **Deadline tasks** are listed once, with their work days: Enter finishes the whole task and Del deletes all of it. To tick or delete a single session, use the main list or a calendar.

## Find

Press **/** (or **Ctrl+F**) and type. All words must match, in any order, and capitals and accents don't matter (`cuprija` finds "ćuprija"). Up / Down choose, **Enter** goes there, **Esc** closes. Finished tasks are found too. A task without a date opens on the All Tasks screen.

## Keys

| Key                        | Action                                              |
|----------------------------|-----------------------------------------------------|
| Tab / Shift+Tab            | next / previous screen                              |
| Up / Down, PgUp / PgDn     | select an entry                                     |
| `x`, then Enter            | open the All Tasks screen                           |
| Enter (empty line)         | tick a task / mark an event as passed               |
| Enter (with text)          | add the entry (or save it while editing)            |
| F2 or Ctrl+E               | edit the selected entry                             |
| Del or Ctrl+D              | delete the selected entry (asks first)              |
| Esc                        | clear the command line / cancel an edit             |
| `/` or Ctrl+F              | find                                                |
| `?` or F1                  | help                                                |
| F10 or Ctrl+O              | options                                             |
| Ctrl+Q                     | quit                                                |

If the terminal doesn't support Ctrl+F, use `/`.

## Options (F10)

Up / Down pick a row, Left / Right change it, Esc closes. Changes are saved at once.

* **Color scheme:** Classic, Blue, Amber, Green or Light.
* **Frame style:** *DOS lines*, or *Plain ASCII* if your terminal shows `?` or boxes instead.
* **Notes on the main list:** today only, or the last 1, 3, 7 (default), 14, 30 days, or all.
* **Start with:** the main list, the month calendar, the week calendar or All Tasks.
* **Choose notes folder...:** opens a folder browser. **Enter** opens a folder, **Backspace** goes up, **N** makes a new folder, **T** lets you type a path, and **Space** uses the folder shown at the top. You can copy your notes along. Nothing is ever moved or deleted.
* **Use the automatic notes folder:** goes back to the default folder.
* **Delete all data...:** deletes all your notes files, including anything you wrote in them by hand, after two confirmations. **[ No ]** is selected by default.

## Command line

```
node doschedule.js                   start the planner
node doschedule.js --where           show which folder holds your notes
node doschedule.js --reset-folder    forget the folder chosen in the options
node doschedule.js --data <folder>   use another notes folder for this run
node doschedule.js --help            list these
```

## Your notes are plain files

One Markdown file per month, with one section per day. You can read them in any text editor:

```markdown
# 2026-03

## 2026-03-14 Saturday
- [ ] !!! Buy ice cream
- [x] Pay rent
- [o] 14:30-15:30 Dentist
- [-] Check that website
```

`[ ]` open task, `[x]` done, `[o]` event, `[ø]` event that has passed, `[-]` note. Everything is saved after every change.

Tasks without a date are in one more file, `no-date.md`, which starts with the line `# No date`.

If you edit a file by hand, keep its first line (`# 2026-03` or `# No date`) and save it as UTF-8 text. Otherwise DOSchedule leaves that file alone and tells you so when it starts.

## The philosophy behind DOSchedule

I built DOSchedule for myself, and I use it every day to solve my own workflow problem. Now that I trust it with my notes, I'm sharing it publicly in the hope that it helps someone else too.

Although I understand certain code elements and what they do, I am not a developer. I built DOSchedule with Claude, an AI assistant. I have ideas and a clear picture of the tools I need; I design it in words and drawings, and Claude does the code. Then we test every change, and nothing ships before I've used it in my own daily work.

I know many people are wary of "vibe coding" and "AI slop", and I understand why. DOSchedule isn't meant to add to that pile: it's a tool I use, and I'll keep using, testing, and developing it for as long as it's part of my day.

I know it's common sense, but it's worth repeating every so often: back up your work, and since these notes aren't encrypted, never store anything sensitive, like passwords or bank details.

If you use DOSchedule, I'd love to hear from you: ideas, wishes, problems, anything. Open an issue on GitHub; I read every one.

## License and author

DOSchedule is free software under the [MIT License](LICENSE): you may use, copy, change and share it.
Copyright (c) 2026 Arnel Šarić Sharan (dukkhat).
