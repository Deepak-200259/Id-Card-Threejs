import Experience from "../Experience.js";
import { UIColor, UIInput } from "../Utils/UIManager.js";
import Environment from "./Environment.js";
import IDCard from "./IDCard.js";

export default class World {
  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.resources = this.experience.resources;

    // Wait for resources
    this.resources.on("ready", () => {
      this.card = new IDCard();
      this.environment = new Environment();
    });
  }

  update() {}
}
