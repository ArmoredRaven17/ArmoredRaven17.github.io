// Every game and app on the hub. To add an app, add one { name, url, desc } entry
// to its game's `apps`, or to one of its `groups` when the game is split into groups;
// leave `url` off and set `soon: true` for one that isn't live yet. A group's
// optional `color` tints its heading, its app names and the left edge of its cards.
// To add a game, add a new block. The MHGU blurbs match the in-app "Other MHGU Apps" modal.
// A game's optional `note` puts a * after its title and the note under its apps.
// A group's optional `mark` follows its heading and points to a note in PAGE_NOTES.
const REVIEW_NOTE = 'Game Data is still being reviewed; some mistakes may have gotten through, ' +
  'I apologize for any incorrect info presented at this time.';

// Footnotes at the bottom of the page.
const PAGE_NOTES = [
  '**The rendering apps involve a lot more decode work, mainly for effects. The basic rendering ' +
    'work is not as involved. Keep in mind Animations will be reviewed once effects in place, ' +
    'so expect some serious jank.',
];

const GAMES = [
  {
    short: 'MHGU',
    name: 'Monster Hunter Generations Ultimate',
    groups: [
      { name: 'Database', color: '#c792ff', apps: [
        { name: 'MHGU LookUp', url: 'https://armoredraven17.github.io/mhgu-lookup-blazor/',
          desc: 'A reference for weapons, armor, skills, monsters, quests and items, read from the game itself.' },
      ] },
      { name: 'Informational', color: '#4fd1c5', apps: [
        { name: 'Armor Skills Explained', url: 'https://armoredraven17.github.io/mhgu-armor-skills-explained/',
          desc: "Every armor skill: the game's own description, then what it actually does, with the numbers." },
        { name: 'Talisman Odds', url: 'https://armoredraven17.github.io/mhgu-talisman-odds/',
          desc: 'Enter a talisman and see the exact odds of rolling it, from quest charms and the Melding Pot.' },
        { name: 'Weapon Trees', url: 'https://armoredraven17.github.io/mhgu-weapon-trees/',
          desc: 'Browse every weapon upgrade tree, with full stats on any node you click.' },
      ] },
      { name: 'Utilities', color: '#5aa9e6', apps: [
        { name: 'Collection Tracker', url: 'https://armoredraven17.github.io/mhgu-collection-tracker/',
          desc: 'Tracks which weapons, armor and Palico gear you own, and what it costs to finish them.' },
        { name: 'Equipment Box', url: 'https://armoredraven17.github.io/mhgu-equipment-box/',
          desc: 'Mirrors the in-game box — 2000 hunter slots and 1000 Palico — so you can plan where things sit.' },
        { name: 'Equipment Set Finder', url: 'https://armoredraven17.github.io/mhgu-equipment-set-finder/',
          desc: 'Pick the armor skills you want and it searches every armor, talisman and decoration combination for sets that activate them.' },
        { name: 'Hunting Log', url: 'https://armoredraven17.github.io/MHGU-Hunting-Log/',
          desc: 'Keeps a running record of your hunts — what you were after, what you wore, who came along.' },
        { name: 'Set Builder', url: 'https://armoredraven17.github.io/mhgu-set-builder/',
          desc: 'Assemble a full set by hand and see exactly which skills it activates.' },
      ] },
      { name: 'Play Augmentation', color: '#6cc46c', apps: [
        { name: 'Quest Randomizer', url: 'https://armoredraven17.github.io/MHGU-Quest-Randomizer/',
          desc: "Rolls random quests when you can't decide what to hunt." },
      ] },
      { name: 'Challenge Run Ideas', color: '#ee5c5c', apps: [
        { name: 'Challenge Run', url: 'https://armoredraven17.github.io/MHGU-Challenge-Run/',
          desc: 'A permadeath challenge run — start from a root weapon, lose it on any quest failure, clear every Key Quest.' },
        { name: 'Zenny Gauntlet', url: 'https://armoredraven17.github.io/MHGU-Zenny-Gauntlet/',
          desc: 'A scored challenge run — fail a hunt or get carted and you lose that weapon/style combo for the rest of the run.' },
      ] },
      { name: 'Silly Things', color: '#f07ab8', apps: [
        { name: 'Bingo', url: 'https://armoredraven17.github.io/MHGU-Bingo/',
          desc: 'Builds a bingo card of hunting goals, with a shareable seed so a group can race the same board.' },
        { name: 'Charm Farm', url: 'https://armoredraven17.github.io/mhgu-charm-farm/',
          desc: 'A Clicker/Idle game about beating up various Brachydios until you finally get the desired God Charms you always wanted.' },
        { name: 'Fishing (Beta)', url: 'https://armoredraven17.github.io/mhgu-fishing/',
          desc: "A fishing sim on the game's own tables — prepare at camp, travel to a locale, come home with the catch." },
        { name: 'Talisman Bingo', url: 'https://armoredraven17.github.io/mhgu-talisman-bingo/',
          desc: 'A bingo card of talisman conditions — keep drawing charms until one finally fills the line you needed.' },
      ] },
      { name: 'Viewers', mark: '**', color: '#e8a13a', apps: [
        { name: 'Armor Viewer (WIP: Advanced)', url: 'https://armoredraven17.github.io/mhgu-armor-viewer/',
          desc: "Renders MHGU armors in 3D while allowing for some customizations not allowed in game for people to create fashion sets." },
        { name: 'Locale Viewer', soon: true,
          desc: 'Renders the hunting locales and their areas in 3D.' },
        { name: 'Monster Viewer (WIP: Advanced)', url: 'https://armoredraven17.github.io/mhgu-monster-viewer/',
          desc: 'Renders every monster in 3D with its own motion lists, so you can watch what they actually do.' },
      ] },
    ],
  },
  {
    short: 'MH4U',
    name: 'Monster Hunter 4 Ultimate',
    note: REVIEW_NOTE,
    groups: [
      { name: 'Informational', color: '#4fd1c5', apps: [
        { name: 'Armor Skills Explained', url: 'https://armoredraven17.github.io/mh4u-armor-skills-explained/',
          desc: "Every armor skill: the game's own description, then what it actually does, with the numbers." },
        { name: 'Weapon Trees', url: 'https://armoredraven17.github.io/mh4u-weapon-trees/',
          desc: 'Every weapon upgrade tree, with full stats on any node.' },
      ] },
      { name: 'Utilities', color: '#5aa9e6', apps: [
        { name: 'Collection Tracker', url: 'https://armoredraven17.github.io/mh4u-collection-tracker/',
          desc: 'Tracks which weapons and armor you own, and what it costs to finish them.' },
        { name: 'Equipment Set Finder', url: 'https://armoredraven17.github.io/mh4u-equipment-set-finder/',
          desc: 'Pick the armor skills you want and it searches every armor, talisman and decoration combination for sets that activate them.' },
        { name: 'Hunting Log', url: 'https://armoredraven17.github.io/mh4u-hunting-log/',
          desc: 'Keeps a running record of your hunts — what you were after, what you wore, who came along.' },
      ] },
      { name: 'Play Augmentation', color: '#6cc46c', apps: [
        { name: 'Quest Randomizer', url: 'https://armoredraven17.github.io/mh4u-quest-randomizer/',
          desc: "Rolls a random quest and weapon when you can't decide what to hunt." },
      ] },
      { name: 'Viewers', mark: '**', color: '#e8a13a', apps: [
        { name: 'Armor Viewer (WIP: Basic)', url: 'https://armoredraven17.github.io/mh4u-armor-viewer/',
          desc: "Renders MH4U armors in 3D while allowing for some customizations not allowed in game for people to create fashion sets." },
        { name: 'Monster Viewer (WIP: Basic)', url: 'https://armoredraven17.github.io/mh4u-monster-viewer/',
          desc: 'Every monster in 3D with its own motion lists.' },
      ] },
    ],
  },
  {
    short: 'MH3U',
    name: 'Monster Hunter 3 Ultimate',
    note: REVIEW_NOTE,
    groups: [
      { name: 'Informational', color: '#4fd1c5', apps: [
        { name: 'Armor Skills Explained', url: 'https://armoredraven17.github.io/mh3u-armor-skills-explained/',
          desc: "Every armor skill: the game's own description, then what it actually does, with the numbers." },
        { name: 'Talisman Tables', url: 'https://armoredraven17.github.io/mh3u-talisman-tables/',
          desc: "Every talisman each of the game's 17 talisman tables can give, and which tables can give the one you're after." },
        { name: 'Weapon Trees', url: 'https://armoredraven17.github.io/mh3u-weapon-trees/',
          desc: 'Every weapon upgrade tree, with full stats on any node.' },
      ] },
      { name: 'Utilities', color: '#5aa9e6', apps: [
        { name: 'Collection Tracker', url: 'https://armoredraven17.github.io/mh3u-collection-tracker/',
          desc: 'Tracks which weapons and armor you own, and what it costs to finish them.' },
        { name: 'Equipment Set Finder', url: 'https://armoredraven17.github.io/mh3u-equipment-set-finder/',
          desc: 'Pick the armor skills you want and it searches every armor, talisman and decoration combination for sets that activate them.' },
        { name: 'Hunting Log', url: 'https://armoredraven17.github.io/mh3u-hunting-log/',
          desc: 'Keeps a running record of your hunts — what you were after, what you wore, who came along.' },
      ] },
      { name: 'Play Augmentation', color: '#6cc46c', apps: [
        { name: 'Quest Randomizer', url: 'https://armoredraven17.github.io/mh3u-quest-randomizer/',
          desc: "Rolls a random quest and weapon when you can't decide what to hunt." },
      ] },
      { name: 'Viewers', mark: '**', color: '#e8a13a', apps: [
        { name: 'Armor Viewer (WIP: Basic)', url: 'https://armoredraven17.github.io/mh3u-armor-viewer/',
          desc: "Renders MH3U armors in 3D while allowing for some customizations not allowed in game for people to create fashion sets." },
        { name: 'Armor Viewer HD (WIP: Basic)', url: 'https://armoredraven17.github.io/mh3u-armor-viewer-hd/',
          desc: "Renders MH3U armors in 3D while allowing for some customizations not allowed in game for people to create fashion sets." },
        { name: 'Monster Viewer (WIP: Basic)', url: 'https://armoredraven17.github.io/mh3u-monster-viewer/',
          desc: 'Every monster in 3D with its own motion lists.' },
        { name: 'Monster Viewer HD (WIP: Basic)', url: 'https://armoredraven17.github.io/mh3u-monster-viewer-hd/',
          desc: "The Monster Viewer with the Wii U version's higher-resolution models and textures." },
      ] },
    ],
  },
  {
    short: 'MHTri',
    name: 'Monster Hunter Tri',
    groups: [
      { name: 'Informational', color: '#4fd1c5', apps: [
        { name: 'Charm Tables', url: 'https://armoredraven17.github.io/mhtri-charm-tables/',
          desc: 'Every talisman a Mystery, Shining or Timeworn Charm can turn into.' },
      ] },
    ],
  },
  {
    short: 'MHFU',
    name: 'Monster Hunter Freedom Unite',
    groups: [
      { name: 'Database', color: '#c792ff', apps: [
        { name: 'MHFU LookUp', url: 'https://armoredraven17.github.io/MHFU-LookUp/',
          desc: 'A reference for weapons, armor, monsters, quests, items and gathering.' },
      ] },
      { name: 'Utilities', color: '#5aa9e6', apps: [
        { name: 'Equipment Set Finder', url: 'https://armoredraven17.github.io/mhfu-equipment-set-finder/',
          desc: 'Pick the armor skills you want and it searches every armor and decoration combination for sets that activate them.' },
        { name: 'Hunting Log', url: 'https://armoredraven17.github.io/mhfu-hunting-log/',
          desc: 'Keeps a running record of your hunts — what you were after, what you wore, who came along.' },
      ] },
      { name: 'Viewers', mark: '**', color: '#e8a13a', apps: [
        { name: 'Armor Viewer (WIP: Basic)', url: 'https://armoredraven17.github.io/mhfu-armor-viewer/',
          desc: "Renders MHFU armors in 3D while allowing for some customizations not allowed in game for people to create fashion sets." },
        { name: 'Monster Viewer (WIP: Basic)', url: 'https://armoredraven17.github.io/mhfu-monster-viewer/',
          desc: 'Renders every monster in 3D with its own animations and part breaks, so you can watch what they actually do.' },
      ] },
    ],
  },
  {
    short: 'MHW',
    name: 'Monster Hunter World',
    groups: [
      { name: 'Viewers', mark: '**', color: '#e8a13a', apps: [
        { name: 'Armor Viewer (WIP: Basic)', url: 'https://armoredraven17.github.io/mhw-armor-viewer/',
          desc: "Renders MHW armors in 3D while allowing for some customizations not allowed in game for people to create fashion sets." },
        { name: 'Monster Viewer (WIP: Basic)', url: 'https://armoredraven17.github.io/mhw-monster-viewer/',
          desc: "Renders World and Iceborne monsters in 3D from the game's own models, textures, motions and hit zones." },
      ] },
    ],
  },
  {
    short: 'MHRise',
    name: 'Monster Hunter Rise',
    groups: [
      { name: 'Viewers', mark: '**', color: '#e8a13a', apps: [
        { name: 'Armor Viewer (WIP: Basic)', url: 'https://armoredraven17.github.io/mhrise-armor-viewer/',
          desc: "Renders MHRise armors in 3D while allowing for some customizations not allowed in game for people to create fashion sets." },
        { name: 'Monster Viewer (WIP: Basic)', url: 'https://armoredraven17.github.io/mhrise-monster-viewer/',
          desc: "Renders Rise and Sunbreak monsters in 3D from the game's own models, textures, motions and hit zones." },
      ] },
    ],
  },
];

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

const main = document.getElementById('games');
for (const game of GAMES) {
  const section = el('section', 'game');
  const head = el('h2');
  head.append(el('span', 'game-tag', game.short), ' ', game.name + (game.note ? '*' : ''));
  section.append(head);

  for (const group of game.groups || [{ apps: game.apps }]) {
    const wrap = el('div', 'group-wrap');
    if (group.color) wrap.style.setProperty('--group', group.color);
    if (group.name) wrap.append(el('h3', 'group', group.name + (group.mark || '')));
    wrap.append(grid(group.apps));
    section.append(wrap);
  }
  if (game.note) section.append(el('p', 'game-note', '*' + game.note));
  main.append(section);
}

if (PAGE_NOTES.length) {
  const footer = el('footer', 'page-notes');
  for (const note of PAGE_NOTES) footer.append(el('p', 'game-note', note));
  main.append(footer);
}

function grid(apps) {
  const g = el('div', 'grid');
  for (const app of apps) {
    const card = app.url ? el('a', 'card') : el('div', 'card soon');
    if (app.url) card.href = app.url;
    const title = el('span', 'card-name', app.name);
    if (app.soon) title.append(' ', el('span', 'soon-tag', 'Coming soon'));
    card.append(title, el('span', 'card-desc', app.desc));
    g.append(card);
  }
  return g;
}
