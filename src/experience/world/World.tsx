import { Scene, AxesHelper } from "three";
import Experience from "../Experience";
import Resources from "../Resources";
import House from "./House";
import Environment from "./Environment";
import Text from "./Text";
import Infestation from "./Infestation";

export default class World {
  public experience: Experience;
  public scene: Scene;
  public environment!: Environment;
  public resources: Resources;
  public infestation!: Infestation;
  public text!: Text;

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
    const house = new House();
    this.infestation = new Infestation();
  }

  public update(): void {
    if (this.infestation) {
      this.infestation.update();
    }
    if (this.environment) {
      this.environment.update();
    }
  }

  public scroll(): void {
    this.text.lift();
  }
}
