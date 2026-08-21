import { PerspectiveCamera, Vector3 } from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Scene } from "three";
import Experience from "./Experience";
import type Sizes from "../utils/Sizes";
import type Debug from "../utils/Debug";
import type GUI from "lil-gui";
import type Scroller from "../utils/Scroller";

export default class Camera {
  public instance!: PerspectiveCamera;
  public controls!: OrbitControls;
  public experience: Experience;
  public sizes: Sizes;
  public canvas: HTMLCanvasElement;
  public scene: Scene;
  public scroller: Scroller;
  public debug: Debug;

  public cameraFolder!: GUI;

  constructor() {
    this.experience = new Experience();
    this.sizes = this.experience.sizes;
    this.canvas = this.experience.canvas;
    this.scene = this.experience.scene;
    this.debug = this.experience.debug;
    this.scroller = this.experience.scroller;

    this.setInstance();
    this.setControls();
    //this.setDebug();
  }

  public setInstance(): void {
    this.instance = new PerspectiveCamera(
      35,
      this.sizes.width / this.sizes.height,
      0.1,
      100,
    );
    // let xPosition = 15 * Math.cos(2 * Math.PI * page - Math.PI / 2);
    // let zPosition = 15 * Math.sin(2 * Math.PI * page + Math.PI / 2);
    this.instance.position.set(0, 0, 15);
    this.instance.lookAt(new Vector3(0, 0, 0));
    this.scene.add(this.instance);
  }

  public setControls(): void {
    this.controls = new OrbitControls(this.instance, this.canvas);
    this.controls.enableDamping = true;
  }

  public setDebug(): void {
    if (this.debug.active) {
      this.cameraFolder
        .add(this.instance.position, "x")
        .min(-10)
        .max(10)
        .step(1)
        .name("Position X");

      this.cameraFolder
        .add(this.instance.position, "y")
        .min(-10)
        .max(10)
        .step(0.1)
        .name("Position Y");

      this.cameraFolder
        .add(this.instance.position, "z")
        .min(-10)
        .max(10)
        .step(0.1)
        .name("Position Z");
    }
  }

  public resize(): void {
    this.instance.aspect = this.sizes.width / this.sizes.height;
    this.instance.updateProjectionMatrix();
  }

  public update(): void {
    this.controls.update(this.experience.time.delta * 0.01);
    this.controls.update();
  }

  public scroll(): void {}
}
