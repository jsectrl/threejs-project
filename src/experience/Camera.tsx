import { PerspectiveCamera } from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Scene } from "three";
import Experience from "./Experience";
import type Sizes from "../utils/Sizes";

export default class Camera {
  public instance!: PerspectiveCamera;
  public controls!: OrbitControls;
  public experience: Experience;
  public sizes: Sizes;
  public canvas: HTMLCanvasElement;
  public scene: Scene;

  constructor() {
    this.experience = new Experience();
    this.sizes = this.experience.sizes;
    this.canvas = this.experience.canvas;
    this.scene = this.experience.scene;
    this.setInstance();
    this.setControls();
  }

  public setInstance(): void {
    this.instance = new PerspectiveCamera(
      35,
      this.sizes.width / this.sizes.height,
      0.1,
      100,
    );
    this.instance.position.set(7, 3, 7);
    this.scene.add(this.instance);
  }

  public setControls(): void {
    this.controls = new OrbitControls(this.instance, this.canvas);
    this.controls.enableDamping = true;
  }

  public resize(): void {
    this.instance.aspect = this.sizes.width / this.sizes.height;
    this.instance.updateProjectionMatrix();
  }

  public update(): void {
    this.controls.update();
  }
}
