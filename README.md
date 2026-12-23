# Restaurant Complaints: Interactive A2 English Lesson

An interactive, responsive lesson reader for the Boston English Center "Restaurant Complaints" lesson (A2 Advanced, Unit 4). Students move through 17 slides of videos, vocabulary, practice activities and a writing task in the browser.

**Live demo:** https://restaurant-complaints-ten.vercel.app

## Features

- **Slide reader** with previous/next buttons, arrow-key navigation, a slide list, a progress bar, teacher cues, dark/light mode and fullscreen. The current slide is kept in the URL (`#slide-5`), so refreshing and sharing a link both work.
- **Videos with a synced transcript.** The line being spoken is highlighted, and clicking a line jumps the video to it. On laptops the transcript sits beside the video, and on smaller screens below it.
- **Vocabulary cards** with photos. Tapping a card reads the word aloud and opens its meaning and an example sentence.
- **Activities:** listening quizzes, an A/B matching table, embedded Wordwall games and a guided email-writing task with a live word counter.
- **Wrap-up word wall** where students collect the words they learnt.
- Student work (the email draft and the word wall) is saved in the browser.

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS 4, lucide-react icons and oxlint.

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
npm run build     # type-check and build to dist/
npm run preview   # serve the production build
npm run lint      # lint the code
```

## Project structure

```
src/
  data/lesson.ts        All lesson content: slides, text, answers, media
  types/lesson.ts       Slide and content types
  components/
    reader/             App shell: header, sidebar, slide stage
    slides/             Content slides (cover, list, video, vocabulary, Wordwall, wrap-up)
    activities/         Slides students answer (quiz, match, writing)
    ui/                 Shared building blocks (buttons, transcripts, photo credits)
  hooks/                Navigation, theme, speech, saved state, YouTube player
  lib/                  Small pure helpers (text, time, motion, download)
public/                 Images
```

## Editing the lesson

All content lives in `src/data/lesson.ts`. Each slide has a `type`, and `SlideStage` uses it to pick the component.

| Type          | Use                                                                              |
| ------------- | -------------------------------------------------------------------------------- |
| `cover`       | Title slide with unit, lesson badge and photo                                    |
| `list`        | Numbered cards, with optional topic `labels`                                     |
| `video`       | YouTube video and dialogue; add `time: 'm:ss'` to a line to sync it              |
| `vocabulary`  | Photo cards with `meaning`, `example` and `photo`                                |
| `quiz`        | Multiple-choice and gap-fill questions, with optional listening                  |
| `expressions` | Grouped phrases with audio                                                       |
| `match`       | A/B matching table; `rightOrder` sets the order of column B                      |
| `wordwall`    | An embedded Wordwall activity (`src` is the embed URL)                           |
| `writing`     | Guided writing task with checklist, sentence starters and word limits            |
| `wrapUp`      | Reflection question with a word wall                                             |

To add a slide type, add it to the `Slide` union in `src/types/lesson.ts`, create its component and add a `case` in `src/components/reader/SlideStage.tsx`. TypeScript reports any type that is not handled.

## Deployment

The app is a static Vite build and deploys to Vercel with the default settings (framework preset **Vite**, build command `npm run build`, output directory `dist`).

## Notes

- Audio uses the browser's built-in speech voice, so it sounds different on each device.
- Wordwall activities and YouTube videos need an internet connection.

## Photo credits

Photos are from Wikimedia Commons and are used under their licences.

| Photo                         | Author                                  | Licence        |
| ----------------------------- | --------------------------------------- | -------------- |
| [Cover][cover]                | Alpha                                   | CC BY-SA 2.0   |
| [Wrap-up, certainly][waiter]  | Florian Plag                            | CC BY 2.0      |
| [undercooked][undercooked]    | kakyusei                                | CC0            |
| [dish][dish]                  | Unknown                                 | Public domain  |
| [kitchen][kitchen]            | RoyaltyFreeStuff                        | CC BY-SA 4.0   |
| [chef][chef]                  | Matthias Ripp                           | CC BY 2.0      |
| [patience][patience]          | Wellcome Collection                     | CC BY 4.0      |
| [offer][offer]                | Legoland Billund Resort                 | CC BY 3.0      |
| [free drink][drink]           | Kurt Kaiser                             | CC0            |
| [bill][bill]                  | Donald Trung Quoc Don                   | CC BY-SA 4.0   |
| [remove from the bill][bill2] | Donald Trung Quoc Don                   | CC BY-SA 4.0   |
| [make sure][checklist]        | Pixabay user 472301                     | CC0            |
| [medium][medium]              | Ceeseven                                | CC BY-SA 4.0   |
| [rare][rare]                  | LuvsMG481                               | CC BY-SA 4.0   |
| [apologize][sorry]            | butupa                                  | CC BY 2.0      |
| [appreciate][thanks]          | Nate Grigg                              | CC BY 2.0      |
| [fresh fries][fries]          | StockSnap                               | CC0            |
| [sorted][thumbs]              | Carolyn Coles                           | CC BY 2.0      |
| [right away][tray]            | Shixart1985                             | CC BY 2.0      |
| [as quickly as possible][run] | Gerald England                          | CC BY-SA 2.0   |

[cover]: https://commons.wikimedia.org/wiki/File:Diners_-_Le_Traiteur.jpg
[waiter]: https://commons.wikimedia.org/wiki/File:Waiter_in_a_restaurant,_Paris_2011.jpg
[undercooked]: https://commons.wikimedia.org/wiki/File:Raw_chicken_slices.jpg
[dish]: https://commons.wikimedia.org/wiki/File:Spaghetti-prepared.jpg
[kitchen]: https://commons.wikimedia.org/wiki/File:Chefs_Kitchen_Princetown_New_Jersey_picture.jpg
[chef]: https://commons.wikimedia.org/wiki/File:Cooking,_2015.jpg
[patience]: https://commons.wikimedia.org/wiki/File:3_Hourglasses_Wellcome_L0011331.jpg
[offer]: https://commons.wikimedia.org/wiki/File:Western_Aften.jpg
[drink]: https://commons.wikimedia.org/wiki/File:Glass_of_water_ouside.jpg
[bill]: https://commons.wikimedia.org/wiki/File:Chinees_Restaurant_Ying_Ping_receipt,_Winschoten_(2022)_02.jpg
[bill2]: https://commons.wikimedia.org/wiki/File:Restaurant_%27t_Stadhuys_receipt,_Winschoten_(2020)_01.jpg
[checklist]: https://commons.wikimedia.org/wiki/File:Questionnaire-checklist-completed.png
[medium]: https://commons.wikimedia.org/wiki/File:Cut_of_Sirloin_Steak_in_Medium.jpg
[rare]: https://commons.wikimedia.org/wiki/File:Medium_rare_piece_of_steak.jpg
[sorry]: https://commons.wikimedia.org/wiki/File:Apology_Image.jpg
[thanks]: https://commons.wikimedia.org/wiki/File:Thank_You_-_3768979925.jpg
[fries]: https://commons.wikimedia.org/wiki/File:French_Fries.JPG
[thumbs]: https://commons.wikimedia.org/wiki/File:Thumbs_up_at_a_Vancouver_Tim_Hortons.jpg
[tray]: https://commons.wikimedia.org/wiki/File:Serving_coffee_in_a_cafe_during_the_morning_hours_with_a_waiter_carrying_a_tray_of_drinks_for_customers.jpg
[run]: https://commons.wikimedia.org/wiki/File:Hyde_7_Road_Race,_A_group_of_runners_-_geograph.org.uk_-_5008986.jpg
