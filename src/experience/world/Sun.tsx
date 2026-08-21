import { Lensflare, LensflareElement } from "three/addons/objects/Lensflare.js";
import Experience from "../Experience";
import { Scene, PointLight } from "three";
import Resources from "../Resources";
import type Debug from "../../utils/Debug";
import type GUI from "lil-gui";

export default class Sun {
  public experience!: Experience;
  public scene!: Scene;
  public canvas!: HTMLCanvasElement;
  public resources!: Resources;
  public debug!: Debug;
  public sunFolder!: GUI;
  public light!: PointLight;

  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.canvas = this.experience.canvas;
    this.resources = this.experience.resources;
    this.debug = this.experience.debug;

    this.setSun();
  }

  public setSun(): void {
    this.light = new PointLight(0xffffff, 100, 2000);
    this.light.position.set(2, 2, -0.5);
    this.scene.add(this.light);
    const lensflare = new Lensflare();
    lensflare.addElement(
      new LensflareElement(this.resources.items.lensflare0, 1024, 0),
    );
    lensflare.addElement(
      new LensflareElement(this.resources.items.lensflare3, 1024, 0),
    );
    this.light.add(lensflare);
  }

  public setSunDebug(): void {
    if (this.debug.active) {
      this.sunFolder = this.debug.ui.addFolder("sun");
      this.sunFolder
        .add(this.light.position, "x")
        .name("sunX")
        .min(-5)
        .max(5)
        .step(0.1);
      this.sunFolder
        .add(this.light.position, "y")
        .name("sunY")
        .min(-5)
        .max(5)
        .step(0.1);
      this.sunFolder
        .add(this.light.position, "z")
        .name("sunZ")
        .min(-5)
        .max(5)
        .step(0.1);
    }
  }
}
