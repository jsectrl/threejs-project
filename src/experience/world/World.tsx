import { Scene, Vector3 } from "three";
import Experience from "../Experience";
import Resources from "../Resources";
import House from "./House";
import Environment from "./Environment";
import Infestation from "./Infestation";
import Sun from "./Sun";

export default class World {
  public experience: Experience;
  public scene: Scene;
  public environment!: Environment;
  public resources: Resources;
  public infestation!: Infestation;
  public house!: House;
  public text!: Text;
  public sun!: Sun;
  public origin!: Vector3;
  public rotation!: Vector3;

  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.resources = this.experience.resources;
    this.origin = new Vector3(-3, -1, 1.5);
    this.rotation = new Vector3(0.2, -0.3, 0);

    this.resources.on("ready", () => {
      this.environment = new Environment();
      this.setWorld();
    });
  }

  public setWorld() {
    this.house = new House(this.origin, this.rotation);
    this.sun = new Sun();
    this.infestation = new Infestation(this.origin);
  }

  public update(): void {
    if (this.infestation) {
      this.infestation.update();
    }
    if (this.environment) {
      this.environment.update();
    }
  }
}
