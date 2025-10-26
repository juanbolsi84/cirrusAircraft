import CommonActions from "../Utilities/CommonActions.js"; 

export default class VisionJet{
    constructor(page){
        this.page = page;
        this.actions = new CommonActions(page);
    }
}