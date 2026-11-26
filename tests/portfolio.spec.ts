import { expect, test } from '@playwright/test'
import { projects } from '../src/data/projects'

test.beforeEach(async ({ page }) => {
  await page.route('https://api.github.com/**', (route) => route.fulfill({ json: [] }))
  await page.goto('/')
})

test('mobile navigation reaches a section and closes the menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'Open navigation' }).click()
  const experience = page.getByRole('navigation').getByRole('link', { name: 'Experience' })
  await experience.click()
  await expect(page).toHaveURL(/#experience$/)
  await expect(page.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('nav a[href="#experience"]')).toHaveAttribute('aria-current', 'location')
})

test('theme switching persists on reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  const toggle = page.getByRole('button', { name: 'Dark mode' })
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await toggle.click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
})

test('all six case studies open and Escape restores their trigger', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.getByRole('link', { name: 'View Projects' }).click()
  await expect(page.locator('.project-card')).toHaveCount(6)
  for (const { title, repository, relatedRepository, images } of projects) {
    const trigger = page.getByRole('button', { name: `Explore ${title}`, exact: true })
    await trigger.click()
    const dialog = page.getByRole('dialog', { name: title })
    await expect(dialog.getByRole('heading', { name: 'Technical implementation' })).toBeVisible()
    const github = dialog.getByRole('link', { name: 'View on GitHub' })
    if (repository) {
      await expect(github).toHaveAttribute('href', repository)
      await expect(github).toHaveAttribute('target', '_blank')
    } else {
      await expect(github).toHaveCount(0)
    }
    if (relatedRepository) {
      const related = dialog.getByRole('link', { name: relatedRepository.label })
      await expect(related).toHaveAttribute('href', relatedRepository.url)
      await expect(related).toHaveAttribute('target', '_blank')
    }
    await expect(dialog.getByRole('button', { name: 'Close project' })).toBeFocused()
    if (images?.length) {
      const thumbnail = dialog.getByRole('button', { name: `Enlarge: ${images[0].alt}` })
      await thumbnail.click()
      const lightbox = page.getByRole('dialog', { name: `${title} project media` })
      await expect(lightbox.getByRole('img')).toHaveAttribute('src', images[0].src)
      await expect.poll(() => lightbox.getByRole('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
      await page.keyboard.press('Escape')
      await expect(lightbox).toBeHidden()
      await expect(thumbnail).toBeFocused()
    }
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
  }
})

test('terminal runs predefined commands, suggests matches, and recalls history', async ({ page }) => {
  const open = page.getByRole('button', { name: 'Open developer terminal' })
  await open.click()
  const field = page.getByRole('textbox', { name: 'Command', exact: true })
  const output = page.getByRole('log', { name: 'Terminal output' })
  await expect(field).toBeFocused()
  await field.fill('who')
  await field.press('Tab')
  await expect(field).toHaveValue('whoami')
  await field.press('Enter')
  await expect(output).toContainText('Kaveesha Gunarathne')
  await field.press('ArrowUp')
  await expect(field).toHaveValue('whoami')
  await field.fill('whoami && echo arbitrary')
  await field.press('Enter')
  await expect(output).toContainText('Unknown command')
  await field.fill('projects')
  await field.press('Enter')
  await expect(output).toContainText('Eagle Horizon')
  await expect(output).toContainText('BCD Arithmetic & Digital Logic Design')
  await expect(output).toContainText('Robotic Vacuum Cleaner')
  await field.fill('clear')
  await field.press('Enter')
  await expect(output).not.toContainText('Kaveesha Gunarathne')
  await field.fill('exit')
  await field.press('Enter')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(open).toBeFocused()
})

test('command palette filters with the global shortcut and opens a project', async ({ page }) => {
  const open = page.getByRole('button', { name: 'Open command palette' })
  await open.focus()
  await page.keyboard.press('Control+k')
  const search = page.getByRole('combobox', { name: 'Search portfolio actions' })
  await expect(search).toBeFocused()
  await search.fill('no matching item')
  await expect(page.getByRole('dialog', { name: 'Command palette' }).getByRole('status')).toContainText('No matching actions')
  await search.press('Escape')
  await expect(open).toBeFocused()
  await page.keyboard.press('Meta+k')
  await search.fill('BCD')
  await search.press('ArrowDown')
  await search.press('Enter')
  await expect(page.getByRole('dialog', { name: 'Mini-Processor' })).toBeVisible()
})

test('decorative animations pause offscreen and respect reduced motion', async ({ page }) => {
  const hero = page.locator('.hero')
  await expect(hero).toHaveAttribute('data-decorative-active', 'true')
  await page.locator('#projects').evaluate((element) => element.scrollIntoView({ behavior: 'instant' }))
  await expect(hero).toHaveAttribute('data-decorative-active', 'false')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(hero.locator('.hero-mesh')).toHaveCSS('animation-name', 'none')
})
