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
    console.log("Experience", this.canvas);
    this.sizes = new Sizes();
    this.time = new Time();
    this.debug = new Debug();
    this.scene = new THREE.Scene();
    this.scroller = new Scroller();
    this.camera = new Camera();
    this.renderer = new Renderer();
    this.resources = new Resources(Sources);
    this.world = new World();

    // Handling rezising
    this.sizes.on("resize", () => {
      this.resize();
    });

    // Handling time passing
    this.time.on("update", () => {
      this.update();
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

  public destroy(): void {
    this.sizes.off("resize");
    this.time.off("tick");
    this.scene.traverse((child) => {
      // Test if it's a mesh
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();

        // Loop through the material properties
        for (const key in child.material) {
          const value = child.material[key];

          // Test if there is a dispose function
          if (value && typeof value.dispose === "function") {
            value.dispose();
          }
        }
      }
    });
    this.camera.controls.dispose();
    this.renderer.instance.dispose();
    if (this.debug.active) this.debug.ui.destroy();
  }
}
