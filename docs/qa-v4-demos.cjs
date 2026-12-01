const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');
const { bubbleSort, calculate } = require('../demos/cpp-exercises/demo.js');

const origin = process.argv[2] || 'http://127.0.0.1:8000';
const chromiumPath = process.env.CHROMIUM_PATH || (fs.existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);

async function gamePage(browser, randomMode = 'clear') {
  const page = await browser.newPage();
  await page.addInitScript(mode => {
    let draw = 0;
    Math.random = () => {
      if (mode === 'blocked') return 0.1;
      if (mode !== 'combat') return 0.5;
      const index = draw++;
      // A chest to the right of the start, then a skeleton at (1, 1).
      if (index === 597) return 0.005;
      if (index === 615) return 0.02;
      return 0.5;
    };
  }, randomMode);
  await page.goto(new URL('/games/dungeoncrawler/', origin).href);
  await page.locator('[data-start]').click();
  await page.waitForFunction(() => document.querySelector('[data-level]').textContent === '1');
  return page;
}

async function move(page, ...keys) {
  await page.locator('#dungeon-canvas').evaluate((canvas, sequence) => {
    for (const key of sequence) canvas.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
  }, keys);
}

async function checkDungeon(browser) {
  const clear = await gamePage(browser);
  const level = clear.locator('[data-level]');
  const gate = [...Array(7).fill('ArrowRight'), ...Array(17).fill('ArrowUp')];
  try {
    await move(clear, ...gate, 'ArrowLeft', 'ArrowRight');
    await clear.waitForFunction(() => Number(document.querySelector('[data-level]').textContent) >= 2);
    await clear.waitForTimeout(100);
    assert.equal(await level.textContent(), '2', 'One gate entry advances exactly one level');

    await clear.locator('[data-reset]').click();
    await clear.locator('[data-start]').click();
    await clear.locator('#dungeon-canvas').evaluate((canvas, sequence) => {
      for (const key of [...sequence, 'r']) canvas.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
      document.querySelector('[data-start]').click();
    }, gate);
    // Give the previous run's gate animation time to finish.
    await clear.waitForTimeout(600);
    assert.equal(await level.textContent(), '1', 'A restarted run does not inherit the previous gate timer');
  } finally { await clear.close(); }

  const blocked = await gamePage(browser, 'blocked');
  try {
    await move(blocked, 'ArrowLeft', ...Array(17).fill('ArrowUp'));
    await blocked.waitForFunction(() => document.querySelector('[data-level]').textContent === '2', undefined, { timeout: 5000 });
  } finally { await blocked.close(); }

  const combat = await gamePage(browser, 'combat');
  try {
    const message = combat.locator('[data-message]');
    await move(combat, 'ArrowRight');
    assert.match(await message.textContent(), /Chest opened: \+40 gold, \+16 HP/);
    assert.equal(await combat.locator('[data-hp]').textContent(), '66');
    await move(combat, 'ArrowRight');
    assert.match(await message.textContent(), /already empty/);
    assert.equal(await combat.locator('[data-gold]').textContent(), '40');

    await move(combat, 'ArrowLeft', 'ArrowLeft', ...Array(17).fill('ArrowUp'));
    assert.match(await message.textContent(), /hit the skeleton for 15 damage/);
    await move(combat, 'ArrowUp');
    assert.match(await message.textContent(), /Skeleton defeated/);
    assert.equal(await combat.locator('[data-gold]').textContent(), '43');
  } finally { await combat.close(); }
  console.log('DUNGEON: reachable fallback, gate transition, restart safety, chest and combat passed');
}

async function checkSimulation(browser) {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  try {
    await page.addInitScript(() => {
      let render, ball;
      window.requestAnimationFrame = callback => { render = callback; return 1; };
      window.cancelAnimationFrame = () => { render = undefined; };
      const arc = CanvasRenderingContext2D.prototype.arc;
      CanvasRenderingContext2D.prototype.arc = function (x, y, radius, ...angles) {
        if (radius === 7) ball = [x, y];
        return arc.call(this, x, y, radius, ...angles);
      };
      window.plinkoFrames = count => {
        const positions = [];
        for (let frame = 0; frame < count; frame += 1) {
          render(1 + frame * 1000 / 60);
          positions.push(ball);
        }
        return positions;
      };
    });
    await page.goto(new URL('/demos/simulation/', origin).href);
    await page.locator('[data-lang="de"]').click();
    assert.equal(await page.locator('#status').textContent(), 'Pausiert');
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('lang'), 'de');
    await page.locator('#mode').selectOption('shrinking');
    assert.equal(await page.locator('#mode-label').textContent(), 'Schrumpfender Kreis');
    await page.locator('#mode').selectOption('plinko');
    assert.equal(await page.locator('#speed').isDisabled(), true);
    await page.locator('#toggle').click();
    assert.equal(await page.locator('#status').textContent(), 'Läuft');

    const positions = await page.evaluate(() => window.plinkoFrames(120));
    const [pegX, pegY] = [161, 185];
    const contact = positions.findIndex(([x, y]) => Math.abs(Math.hypot(x - pegX, y - pegY) - 11.5) < 1e-6);
    assert.ok(contact >= 0, 'The default seed hits the first-row peg');
    const [x, y] = positions[contact];
    const [nextX, nextY] = positions.slice(contact + 1).find(([px, py]) => px !== x || py !== y);
    assert.ok((nextX - x) * (x - pegX) + (nextY - y) * (y - pegY) > 0, 'The ball moves away after contact');
    await page.locator('#toggle').click();
    assert.equal(await page.locator('#status').textContent(), 'Pausiert');
    await page.locator('[data-lang="en"]').click();
    assert.equal(await page.locator('#status').textContent(), 'Paused');
  } finally { await page.close(); }
  console.log('SIMULATION: deterministic Plinko rebound and bilingual controls passed');
}

async function checkCoursework(browser) {
  assert.equal(calculate('sieben geteilt-durch zwei'), 3);
  assert.equal(calculate('sieben dividiert-durch zwei'), 3.5);
  assert.throws(() => calculate('eins geteilt-durch null'), /zero/);
  assert.deepEqual(bubbleSort('-2, 1, -2').result, [-2, -2, 1]);
  assert.equal(bubbleSort('3, 2, 1').steps.length, 3);
  assert.throws(() => bubbleSort('1, 2, 9007199254740992'), /range/);
  const page = await browser.newPage();
  try {
    await page.goto(new URL('/demos/cpp-exercises/', origin).href);
    await page.locator('#tab-calc').focus();
    await page.keyboard.press('End');
    assert.equal(await page.locator('#tab-sort').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('#panel-calc').isVisible(), false);
    await page.keyboard.press('Home');
    await page.locator('#expression').fill('eins geteilt-durch null');
    await page.locator('#calc-form button').click();
    assert.match(await page.locator('#calc-output').textContent(), /Division by zero/);
    await page.locator('[data-lang="de"]').click();
    assert.match(await page.locator('#calc-output').textContent(), /Division durch null/);
  } finally { await page.close(); }
  console.log('COURSEWORK: calculator, sort, error localization and keyboard tab switching passed');
}

(async () => {
  const browser = await chromium.launch({ executablePath: chromiumPath });
  try {
    await checkDungeon(browser);
    await checkSimulation(browser);
    await checkCoursework(browser);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
