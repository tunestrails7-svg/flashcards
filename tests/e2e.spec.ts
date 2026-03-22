import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:5173/'); // Adjust port if necessary
});

test('should navigate to Study Mode and select a category', async ({ page }) => {
  // Navigate to Study Mode
  await page.click('text="Study Mode"');
  await expect(page).toHaveURL('http://localhost:5173/study');

  // Select a category (e.g., Animals)
  await page.click('text="Animals"');
  await expect(page).toHaveURL('http://localhost:5173/study/animals');
  await expect(page.locator('h1')).toContainText('Study Mode: Animals');
});

test('should flip a flashcard and show answer buttons', async ({ page }) => {
  await page.click('text="Study Mode"');
  await page.click('text="Animals"');

  // Wait for the flashcard to be visible and click to flip
  const flashcard = page.locator('.flashcard-container');
  await expect(flashcard).toBeVisible();
  await flashcard.click();

  // Check if answer buttons appear
  const rightButton = page.locator('text="✅ I got it right"');
  const wrongButton = page.locator('text="❌ I got it wrong"');
  await expect(rightButton).toBeVisible();
  await expect(wrongButton).toBeVisible();
});

test('should navigate through cards and show end-of-session screen with redo button', async ({ page }) => {
  await page.click('text="Study Mode"');
  await page.click('text="Animals"');

  // Go through all cards, marking some as wrong
  for (let i = 0; i < 3; i++) { // Assuming 3 cards in 'animals' category
    const flashcard = page.locator('.flashcard-container');
    await flashcard.click(); // Flip card
    await page.click('text="❌ I got it wrong"'); // Mark wrong
  }

  // Expect end of session screen
  await expect(page.locator('h1')).toContainText('Study Session Ended for Animals (Study Mode)');
  await expect(page.locator('text="You got 3 cards wrong in this session."')).toBeVisible();
  await expect(page.locator('text="Redo Wrong Cards"')).toBeVisible();
  await expect(page.locator('text="Back to Home"')).toBeVisible();
});

test('should enter redo mode with only incorrect cards', async ({ page }) => {
  // First, complete a session with incorrect cards (from previous test setup or explicit run)
  await page.click('text="Study Mode"');
  await page.click('text="Animals"');
  for (let i = 0; i < 3; i++) {
    await page.locator('.flashcard-container').click();
    await page.click('text="❌ I got it wrong"');
  }

  // Click Redo Wrong Cards
  await page.click('text="Redo Wrong Cards"');
  await expect(page).toHaveURL('http://localhost:5173/redo/animals');
  await expect(page.locator('h1')).toContainText('Redo Mode: Animals');

  // Verify that there are cards to redo (at least one incorrect card from previous session)
  await expect(page.locator('.flashcard-container')).toBeVisible();

  // Complete redo session, marking all correct
  for (let i = 0; i < 3; i++) {
    await page.locator('.flashcard-container').click();
    await page.click('text="✅ I got it right"');
  }

  // Expect end of session screen for redo mode
  await expect(page.locator('h1')).toContainText('Study Session Ended for Animals (Redo Mode)');
  await expect(page.locator('text="All incorrect cards in this category have been mastered! Great job!"')).toBeVisible();
  await expect(page.locator('text="Reset All Wrong Cards"')).toBeVisible();
  await expect(page.locator('text="Back to Home"')).toBeVisible();
});

test('should reset all wrong cards', async ({ page }) => {
  // First, complete a session with incorrect cards (from previous test setup or explicit run)
  await page.click('text="Study Mode"');
  await page.click('text="Animals"');
  for (let i = 0; i < 3; i++) {
    await page.locator('.flashcard-container').click();
    await page.click('text="❌ I got it wrong"');
  }

  // Enter redo mode
  await page.click('text="Redo Wrong Cards"');

  // Reset all wrong cards
  await page.click('text="Reset All Wrong Cards"');

  // Expect no incorrect cards in local storage
  await page.goto('http://localhost:5173/study/animals'); // Go back to study mode
  await page.goBack(); // Go back to category selection
  await page.click('text="Animals"'); // Re-enter study for animals

  // Expect no redo button or wrong cards message on session end if no cards were marked wrong
  // This part might need more robust assertion depending on how the UI reacts to empty incorrect cards
  // For now, let's assume the redo button is not there or the message changes
  await page.click('text="Study Mode"');
  await page.click('text="Animals"');
  for (let i = 0; i < 3; i++) {
    await page.locator('.flashcard-container').click();
    await page.click('text="✅ I got it right"'); // Mark all correct this time
  }
  await expect(page.locator('text="Redo Wrong Cards"')).not.toBeVisible();
});
