import { Scene, AxesHelper } from "three";
import Experience from "../Experience";
import Resources from "../Resources";
import Floor from "./Floor";
import House from "./House";
import Environment from "./Environment";
import Spider from "./Spider";
import Sun from "./Sun";
import Moon from "./Moon";

export default class World {
  public experience: Experience;
  public scene: Scene;
  public environment!: Environment;
  public resources: Resources;
  public spider!: Spider;
  public sun!: Sun;
  public moon!: Moon;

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
    this.sun = new Sun();
    this.moon = new Moon();
  }

  public update(): void {
    if (this.spider) {
      this.spider.update();
      // this.sun.setPosition();
      // this.moon.setPosition();
    }
  }
}
