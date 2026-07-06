import { AnimationAction, AnimationMixer, Scene } from "three";
import Experience from "../Experience";
import Resources from "../Resources";
import type Debug from "../../utils/Debug";
import type GUI from "lil-gui";
import Time from "../../utils/Time";

interface AnimationFrame {
  mixer: AnimationMixer;
  action: AnimationAction;
}

export default class Spider {
  public experience!: Experience;
  public scene!: Scene;
  public canvas!: HTMLCanvasElement;
  public resources!: Resources;
  public resource!: any;
  public model!: Scene;
  public debug!: Debug;
  public spiderFolder!: GUI;
  public animation!: AnimationFrame;
  public time!: Time;

  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.canvas = this.experience.canvas;
    this.resources = this.experience.resources;
    this.resource = this.resources.items.spiderModel;
    this.debug = this.experience.debug;
    this.time = this.experience.time;

    if (this.debug.active) {
      this.spiderFolder = this.debug.ui.addFolder("spider");
    }

    this.setModel();
    this.setAnimation();
  }

  public setModel(): void {
    this.model = this.resource.scene;
    this.model.scale.set(0.02, 0.02, 0.02);
    this.scene.add(this.model);

    console.log(this.model);
    if (this.debug.active) {
      this.spiderFolder
        .add(this.model.rotation, "x")
        .min(-Math.PI)
        .max(Math.PI)
        .step(0.01)
        .name("Rotation X");

      this.spiderFolder
        .add(this.model.rotation, "y")
        .min(-Math.PI)
        .max(Math.PI)
        .step(0.01)
        .name("Rotation Y");

      this.spiderFolder
        .add(this.model.rotation, "z")
        .min(-Math.PI)
        .max(Math.PI)
        .step(0.01)
        .name("Rotation Z");

      this.spiderFolder
        .add(this.model.position, "x")
        .min(-10)
        .max(10)
        .step(1)
        .name("Position X");

      this.spiderFolder
        .add(this.model.position, "y")
        .min(-10)
        .max(10)
        .step(0.1)
        .name("Position Y");

      this.spiderFolder
        .add(this.model.position, "z")
        .min(-10)
        .max(10)
        .step(0.1)
        .name("Position Z");
    }
  }

  public setAnimation(): void {
    this.animation = {
      mixer: new AnimationMixer(this.model),
      action: null as any,
    };
    this.animation.action = this.animation.mixer.clipAction(
      this.resource.animations[0],
    );
    this.animation.action.play();
  }

  public update() {
    this.animation.mixer.update(this.time.delta * 0.001);
  }
}
