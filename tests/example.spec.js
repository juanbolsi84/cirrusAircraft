import { test, expect } from "playwright/test";
import PomManager from "../Pages/PomManager.js";
import { readAircraftSpecs } from '../Utilities/CsvReader.js';

let pm;

test.beforeEach(async ({page}) => {
  pm = new PomManager(page);
  await pm.homePage.goToHomePage();

})

test('Home page title and URL', async ({page}) => {
  await expect(page).toHaveURL('https://cirrusaircraft.com/');
  await expect(page).toHaveTitle('Cirrus | Innovative Aviation Experiences');

})

test('Go to Vision Jet and validate specs agains .csv file', async ({page}) => {
  await pm.homePage.selectAircraftModel('Vision Jet');
  await expect(page).toHaveTitle('Vision Jet | The Next Evolution');
  // Get expected specs from CSV
  const expectedSpecs = await readAircraftSpecs('Data/visionJetSpecs.csv', 'Vision Jet');

  // Get actual stats from the page
  const actualSpecs = await pm.visionJet.actions.getAircraftStatsFromPage();

  console.log(actualSpecs);
  console.log(expectedSpecs);

  // Assert actual specs match expected specs
  expect(actualSpecs).toEqual(expectedSpecs);

})

test('Go to SR Series and validate specs agains .csv file', async ({page}) => {
  await pm.homePage.selectAircraftModel('SR Series');
  await expect(page).toHaveTitle('SR Series | Cirrus');
  // Get expected specs from CSV
  const expectedSpecs = await readAircraftSpecs('Data/sr-seriesSpecs.csv', 'SR Series');

  // Get actual stats from the page
  const actualSpecs = await pm.srSeries.actions.getAircraftStatsFromPage();

  console.log(actualSpecs);
  console.log(expectedSpecs);

  // Assert actual specs match expected specs
  expect(actualSpecs).toEqual(expectedSpecs);

})