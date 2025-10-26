import CommonActions from "../Utilities/CommonActions.js";

export default class HomePage{
    constructor(page){
        this.page = page;
        this.actions = new CommonActions(page);
    }

    async goToHomePage(){
        await this.actions.navigate('https://cirrusaircraft.com/');
    }

    get menuBtn() {return this.page.getByRole('button', {name: 'Menu'})};
    get aircraftModels() {return this.page.getByRole('link', { name: 'Aircraft', exact: true })};
    get srSeries() {return this.page.locator('.aircraft-nav a.aircraft-nav__menu-item-link', { hasText: 'SR Series' });};
    get visionJet() {return this.page.locator('.aircraft-nav a.aircraft-nav__menu-item-link', { hasText: 'Vision Jet' });};
    get fleetAmpSpecialMission() {return this.page.locator('.aircraft-nav a.aircraft-nav__menu-item-link', { hasText: 'Fleet and Special Mission' });};
    

    async selectAircraftModel(model){
        await this.actions.click(this.menuBtn);
        await this.actions.click(this.aircraftModels);
        switch (model.toLowerCase()){
            case 'sr series':
                await this.actions.click(this.srSeries);
                break;
            
            case 'vision jet':
                await this.actions.click(this.visionJet);
                break;

            case 'fleet and special mission':
                await this.actions.click(this.fleetAmpSpecialMission);
                break;

            default:
                throw new Error(`Unknown aircraft model: ${model}`);
        }

    }

}


/* import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('link', { name: 'Aircraft', exact: true }).click();
  await page.getByRole('link', { name: 'Vision Jet Vision Jet', exact: true }).click();
  await page.getByRole('heading', { name: 'Vision Jet The Next Evolution' }).click();
  await page.getByRole('link', { name: 'Spec', exact: true }).click();
  await page.locator('#spec').getByText('Vision Jet', { exact: true }).click();
  await page.getByText('2,036 ft', { exact: true }).click();
  await page.getByText('1,275 nm', { exact: true }).click();
  await page.getByText('311 ktas', { exact: true }).click();
  await page.locator('div:nth-child(4) > .cb-text-3xl').click();
  await page.getByText('2,450 lb').click();
  await page.getByRole('link', { name: 'See Full Specs' }).click();
  await page.getByText('Specs Weight Maximum Ramp').click();
}); */