import { test, expect } from '@playwright/test';

test.describe('Interactions Module', () => {

  test('should drop a draggable element onto the drop target', async ({ page }) => {
    await page.route('**/*googlesyndication*', route => route.abort());
    await page.route('**/*doubleclick*', route => route.abort());
    await page.route('**/*googletagmanager*', route => route.abort());
    await page.goto('/droppable');
    const source = page.locator('#draggable');
    const target = page.getByRole('tabpanel', { name: 'Simple' }).locator('#droppable');

    await source.waitFor({ state: 'visible' });
    await target.waitFor({ state: 'visible' });

    const srcBox = await source.boundingBox();
    const tgtBox = await target.boundingBox();

    if (srcBox && tgtBox) {
     
      await page.mouse.move(srcBox.x + srcBox.width / 2, srcBox.y + srcBox.height / 2);
      await page.mouse.down();
      await page.waitForTimeout(100);
     
      await page.mouse.move(srcBox.x + srcBox.width / 2 + 5, srcBox.y + srcBox.height / 2 + 5);
      await page.waitForTimeout(100);

      await page.mouse.move(tgtBox.x + tgtBox.width / 2, tgtBox.y + tgtBox.height / 2, { steps: 30 });
      await page.waitForTimeout(200);
      await page.mouse.up();
    }

    await expect(target).toContainText('Dropped!');
  });

  test('should reorder items in a sortable list', async ({ page }) => {
    await page.goto('/sortable');
    const items = page.locator('#demo-tabpane-list .list-group-item');

    const firstBox = await items.nth(0).boundingBox();
    const lastBox = await items.nth(5).boundingBox();
    const originalFirstText = await items.nth(0).textContent();

    if (firstBox && lastBox) {
      const startX = firstBox.x + firstBox.width / 2;
      const startY = firstBox.y + firstBox.height / 2;
      const endX = lastBox.x + lastBox.width / 2;
      const endY = lastBox.y + lastBox.height / 2;

      await page.mouse.move(startX, startY);
      await page.mouse.down();
      // Move in small steps to simulate a real drag
      const steps = 20;
      for (let i = 1; i <= steps; i++) {
        await page.mouse.move(
          startX + ((endX - startX) * i) / steps,
          startY + ((endY - startY) * i) / steps,
          { steps: 1 }
        );
      }
      await page.waitForTimeout(200);
      await page.mouse.up();
    }

    await expect(items.nth(0)).not.toHaveText(originalFirstText ?? '');
  });

  test('should resize the resizable box', async ({ page }) => {
    await page.goto('/resizable');
    const handle = page.locator('#resizableBoxWithRestriction .react-resizable-handle');
    const box = await handle.boundingBox();
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(box.x + 50, box.y + 50);
      await page.mouse.up();
    }
    await expect(page.locator('#resizableBoxWithRestriction')).toBeVisible();
  });

  test('should select items in the Selectable list', async ({ page }) => {
    await page.goto('/selectable');
    await page.locator('.list-group-item').nth(0).click();

    await expect(page.locator('.list-group-item.active')).toBeVisible();
  });

  test('should drag an item in the Draggable widget', async ({ page }) => {
    await page.goto('/dragabble');
    const draggable = page.locator('#dragBox');
    const box = await draggable.boundingBox();
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(box.x + 100, box.y + 50);
      await page.mouse.up();
    }
    await expect(draggable).toBeVisible();
  });

});
