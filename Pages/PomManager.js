import HomePage from "./HomePage.js";
import VisionJet from "./VisionJet.js";

export default class PomManager{
    constructor(page){
        this.page = page;
        this.homePage = new HomePage(page);
        this.visionJet = new VisionJet(page);
    }
}