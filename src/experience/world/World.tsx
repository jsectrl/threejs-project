import { Scene, AxesHelper } from "three";
import Experience from "../Experience";
import Resources from "../Resources";
import Floor from "./Floor";
import House from "./House";
import Environment from "./Environment";
import Spider from "./Spider";

export default class World {
  public experience: Experience;
  public scene: Scene;
  public environment!: Environment;
  public resources: Resources;
  public spider!: Spider;

  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.resources = this.experience.resources;

    this.resources.on("ready", () => {
      this.environment = new Environment();
      this.setWorld();
    });
  }

  public setWorld() {
    const axesHelper = new AxesHelper(5);
    this.scene.add(axesHelper);
    const floor = new Floor();
    const house = new House();
    this.spider = new Spider();
  }

  public update(): void {
    if (this.spider) {
      this.spider.update();
    }
  }
}
