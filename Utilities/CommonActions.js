export default class CommonActions {
    constructor(page) {
        this.page = page;
    }

    async navigate(url) {
        await this.page.goto(url);
    }

    async fill(locator, text) {
        if (typeof locator === 'string') {
            await this.page.fill(locator, text);
        } else {
            await locator.fill(text);
        }
    }

    async click(locator) {
        if (typeof locator === 'string') {
            await this.page.click(locator);
        } else {
            await locator.click();
        }
    }

    async getText(locator) {
        if (typeof locator === 'string') {
            return await this.page.innerText(locator);
        } else {
            return await locator.innerText();
        }
    }


    // All stat containers
    get statContainers() { return this.page.locator('.cb-group.cb-relative', { has: this.page.locator('[data-name="stat"]') }) };

    // Get label relative to container
    get statLabel() { return (container) => container.locator('.cb-text-2xs') };

    // Get value relative to container
    get statValue() { return (container) => container.locator('[data-name="stat"]') };


    // Returns aircraft stats from the page as a JS object
    //@returns {Promise<Object>} - { "Max Passengers": "7", ... }  
    async getAircraftStatsFromPage() {
        const statsObj = {};
        const containers = this.statContainers;

        // Scroll + wait for counters
        const finalValues = await this.waitForFinalStats();

        const count = await containers.count();
        for (let i = 0; i < count; i++) {
            const container = containers.nth(i);

            // Label
            const label = (await this.statLabel(container).innerText())
                .trim()
                .replace(/\n/g, ' ')   // replace newlines with space
                .replace(/\s+/g, ' '); // collapse multiple spaces

            // Value + unit: take the whole first child div
            const valueDiv = container.locator('div').first();
            const valueText = (await valueDiv.innerText()).trim().replace(/\s+/g, ' ');

            statsObj[label] = valueText;
        }

        return statsObj;
    }


    // Wait until all stat counters finish animating
    async waitForFinalStats(timeout = 12000, interval = 100) {
        const containers = this.statContainers;

        // Wait until at least one container is visible
        await containers.first().waitFor({ state: 'visible', timeout });

        const count = await containers.count();
        console.log('Stat containers found:', count);

        // Initialize lastValues with 0
        const lastValues = Array(count).fill(0);
        const startTime = Date.now();

        while (Date.now() - startTime < timeout) {
            let allStable = true;

            for (let i = 0; i < count; i++) {
                const container = containers.nth(i);

                // Scroll container into view to trigger animation
                await container.scrollIntoViewIfNeeded();

                // Grab the numeric value from <span data-name="stat">
                const text = (await this.statValue(container).innerText())
                    .trim()
                    .replace(/,/g, ''); // remove commas

                const num = parseInt(text) || 0;

                // If still zero or increasing, counters not stable yet
                if (num === 0 || num > lastValues[i]) {
                    allStable = false;
                }

                // Update last value
                lastValues[i] = num;
            }

            console.log('Current values:', lastValues);

            if (allStable) {
                console.log('Stat counters stabilized:', lastValues);
                return lastValues;
            }

            // Wait a short interval before next check
            await this.page.waitForTimeout(interval);
        }

        console.error('Last values before timeout:', lastValues);
        throw new Error('Stat counters did not stabilize within timeout');
    }

}