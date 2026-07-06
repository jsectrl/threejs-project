import { Scene } from "three";
import Experience from "../Experience";
import Resources from "../Resources";
import type Debug from "../../utils/Debug";
import type GUI from "lil-gui";

export default class House {
  public experience!: Experience;
  public scene!: Scene;
  public canvas!: HTMLCanvasElement;
  public resources!: Resources;
  public resource!: any;
  public model!: Scene;
  public debug!: Debug;
  public houseFolder!: GUI;

  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.canvas = this.experience.canvas;
    this.resources = this.experience.resources;
    this.resource = this.resources.items.houseModel;
    this.debug = this.experience.debug;

    if (this.debug.active) {
      this.houseFolder = this.debug.ui.addFolder("house");
    }

    this.setModel();
  }

  public setModel(): void {
    this.model = this.resource.scene;
    this.model.scale.set(0.01, 0.01, 0.01);
    this.model.rotation.y = Math.PI * -0.5;
    this.model.position.set(-7, -0.3, -2.5);
    this.scene.add(this.model);

    console.log(this.model);
    if (this.debug.active) {
      this.houseFolder
        .add(this.model.rotation, "x")
        .min(-Math.PI)
        .max(Math.PI)
        .step(0.01)
        .name("Rotation X");

      this.houseFolder
        .add(this.model.rotation, "y")
        .min(-Math.PI)
        .max(Math.PI)
        .step(0.01)
        .name("Rotation Y");

      this.houseFolder
        .add(this.model.rotation, "z")
        .min(-Math.PI)
        .max(Math.PI)
        .step(0.01)
        .name("Rotation Z");

      this.houseFolder
        .add(this.model.position, "x")
        .min(-10)
        .max(10)
        .step(1)
        .name("Position X");

      this.houseFolder
        .add(this.model.position, "y")
        .min(-10)
        .max(10)
        .step(0.1)
        .name("Position Y");

      this.houseFolder
        .add(this.model.position, "z")
        .min(-10)
        .max(10)
        .step(0.1)
        .name("Position Z");
    }
  }
}
