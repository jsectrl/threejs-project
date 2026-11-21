import { WebGLRenderer, type Scene } from "three";
import type Sizes from "../utils/Sizes";
import type Camera from "./Camera";
import Experience from "./Experience";

export default class Renderer {
  public experience: Experience;
  public canvas: HTMLCanvasElement;
  public sizes: Sizes;
  public camera: Camera;
  public scene: Scene;
  public instance!: WebGLRenderer;

  constructor() {
    this.experience = new Experience();
    this.canvas = this.experience.canvas;
    this.sizes = this.experience.sizes;
    this.camera = this.experience.camera;
    this.scene = this.experience.scene;
    console.log(this.sizes);
    this.setInstance();
  }

  public setInstance(): void {
    this.instance = new WebGLRenderer({ canvas: this.canvas, antialias: true });
    this.instance.shadowMap.enabled = true;
    this.instance.setSize(this.sizes.width, this.sizes.height);
    this.instance.setPixelRatio(this.sizes.pixelRatio);
  }

  public resize(): void {
    this.instance.setSize(this.sizes.width, this.sizes.height);
    this.instance.setPixelRatio(this.sizes.pixelRatio);
  }

  public update(): void {
    this.instance.render(this.scene, this.camera.instance);
  }
}
