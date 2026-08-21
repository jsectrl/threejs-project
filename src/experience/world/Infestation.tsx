import { Group, Scene, Vector3 } from "three";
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
  public origin!: Vector3;

  constructor(origin: Vector3) {
    this.experience = new Experience();
    this.resources = this.experience.resources;
    this.scene = this.experience.scene;
    this.origin = origin;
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
    for (let i = 0; i < 200; i++) {
      let model = this.models[Math.floor(Math.random() * this.models.length)];
      const clone = model.scene.clone(true);

      const point = this.randomPointOutsideRadius(new Vector3(0, 0, 0), 4);

      const rotationX = (Math.random() - 0.5) * Math.PI;
      const rotationY = (Math.random() - 0.5) * Math.PI;
      const rotationZ = (Math.random() - 0.5) * Math.PI;

      clone.position.copy(point);
      clone.rotation.set(rotationX, rotationY, rotationZ);
      this.group.add(clone);
    }
    this.group.position.copy(this.origin);
    this.scene.add(this.group);
  }

  public randomPointOutsideRadius(center: Vector3, r: number): Vector3 {
    let point = new Vector3();

    do {
      point.set(
        center.x + (Math.random() - 0.5) * 25,
        center.y + (Math.random() - 0.5) * 25,
        center.z + (Math.random() - 0.5) * 25,
      );
    } while (point.distanceTo(center) < r);

    return point;
  }

  public update(): void {
    const rotation = this.experience.time.delta / 10000;
    this.group.rotation.x += rotation;
    this.group.rotation.y += rotation;
    this.group.rotation.z += rotation;
  }
}
