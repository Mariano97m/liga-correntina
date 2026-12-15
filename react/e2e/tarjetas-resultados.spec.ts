
import { expect, test } from '@playwright/test'

test('HU-1 muestra todos los partidos con sus resultados', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('article')).toHaveCount(12)
  await expect(page.getByText('2 - 1')).toBeVisible()
  await expect(page.getByRole('list', { name: 'Equipos' }).getByText('Camba Cuá FC')).toBeVisible()
})

test('HU-2 identifica ganadores, empates y partidos pendientes', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByText('GANADOR').first()).toBeVisible()
  await expect(page.getByText('EMPATE').first()).toBeVisible()
  await expect(page.getByText('PENDIENTE').first()).toBeVisible()
})
