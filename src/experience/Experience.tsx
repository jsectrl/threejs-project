import Sizes from "../utils/Sizes";
import Time from "../utils/Time";
import Camera from "./Camera";
import * as THREE from "three";
import Renderer from "./Renderer";
import World from "./world/World";
import Sources from "../utils/Sources";
import Resources from "./Resources";
import Debug from "../utils/Debug";
import Scroller from "../utils/Scroller";

let instance: Experience | null = null;

export default class Experience {
  public sizes!: Sizes;
  public time!: Time;
  public scene!: THREE.Scene;
  public camera!: Camera;
  public canvas!: HTMLCanvasElement;
  public renderer!: Renderer;
  public world!: World;
  public resources!: Resources;
  public debug!: Debug;
  public scroller!: Scroller;

  constructor(canvas?: HTMLCanvasElement | null) {
    if (instance) {
      return instance;
    } else {
      instance = this;
    }

    if (canvas) {
      this.canvas = canvas;
    }
    this.sizes = new Sizes();
    this.time = new Time();
    this.debug = new Debug();
    this.scene = new THREE.Scene();
    this.camera = new Camera();
    this.renderer = new Renderer();
    this.resources = new Resources(Sources);
    this.world = new World();
    this.scroller = new Scroller();

    // Handling rezising
    this.sizes.on("resize", () => {
      this.resize();
    });

    // Handling time passing
    this.time.on("update", () => {
      this.update();
    });

    this.scroller.on("scroll", () => {
      this.scroll();
    });
  }

  public resize(): void {
    this.camera.resize();
    this.renderer.resize();
  }

  public update(): void {
    this.camera.update();
    this.renderer.update();
    this.world.update();
  }

  public scroll(): void {
    this.world.scroll();
  }
}
