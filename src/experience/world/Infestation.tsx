import { Color, Group, Scene, Vector3 } from "three";
import Experience from "../Experience";
import type Resources from "../Resources";

export default class Infestation {
  public experience: Experience;
  public resources: Resources;
  public scene: Scene;
  public spiderModel: any;
  public mothModel: any;
  public waspModel: any;
  public antModel: any;
  public roachModel: any;
  public ratModel: any;
  public models: any[];
  public group: Group;

  constructor() {
    this.experience = new Experience();
    this.resources = this.experience.resources;
    this.scene = this.experience.scene;
    this.spiderModel = this.resources.items.spiderModel;
    this.mothModel = this.resources.items.mothModel;
    this.waspModel = this.resources.items.waspModel;
    this.antModel = this.resources.items.antModel;
    this.roachModel = this.resources.items.roachModel;
    this.ratModel = this.resources.items.ratModel;
    this.group = new Group();
    this.models = [
      this.spiderModel,
      this.mothModel,
      this.waspModel,
      this.antModel,
      this.roachModel,
      this.ratModel,
    ];
    this.setModelScales();
    this.setInfestation();
  }

  public setModelScales() {
    this.spiderModel.scene.scale.set(0.4, 0.4, 0.4);
    this.antModel.scene.scale.set(0.03, 0.03, 0.03);
    this.waspModel.scene.scale.set(0.01, 0.01, 0.01);
    this.ratModel.scene.scale.set(0.01, 0.01, 0.01);
    this.roachModel.scene.scale.set(0.01, 0.01, 0.01);
    this.mothModel.scene.scale.set(0.1, 0.1, 0.1);
  }

  public setInfestation(): void {
    for (let i = 0; i < 100; i++) {
      let model = this.models[Math.floor(Math.random() * this.models.length)];
      const clone = model.scene.clone(true);

      const point = this.randomPointOutsideRadius(3);

      const rotationX = (Math.random() - 0.5) * Math.PI;
      const rotationY = (Math.random() - 0.5) * Math.PI;
      const rotationZ = (Math.random() - 0.5) * Math.PI;

      clone.position.copy(point);
      clone.rotation.set(rotationX, rotationY, rotationZ);
      this.group.add(clone);
    }
    this.scene.add(this.group);
  }

  public randomPointOutsideRadius(r: number): Vector3 {
    let point = new Vector3();

    do {
      point.set(
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
      );
    } while (point.length() < r);

    return point;
  }

  public update(): void {
    this.group.rotation.x += this.experience.time.delta / 10000;
    this.group.rotation.y += this.experience.time.delta / 10000;
    this.group.rotation.z += this.experience.time.delta / 10000;
  }
}
