import {
  BoxGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  MeshPhysicalMaterial,
  Scene,
  SphereGeometry,
  Vector3,
} from "three";
import Experience from "../Experience";
import Resources from "../Resources";
import type Debug from "../../utils/Debug";
import type GUI from "lil-gui";
import Infestation from "./Infestation";

export default class House {
  public experience!: Experience;
  public scene!: Scene;
  public resources!: Resources;
  public houseModel!: any;
  public group: Group;
  public debug!: Debug;
  public houseFolder!: GUI;
  public infestation!: Infestation;
  public origin!: Vector3;
  public rotation!: Vector3;

  constructor(origin: Vector3, rotation: Vector3) {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.resources = this.experience.resources;
    this.houseModel = this.resources.items.houseModel;
    this.group = new Group();
    this.debug = this.experience.debug;
    this.origin = origin;
    this.rotation = rotation;

    this.setHouseModel();
    this.setPlatform();
    this.setBubble();
    this.addToScene();
  }

  public setHouseModel(): void {
    const house = this.houseModel.scene;
    house.scale.set(0.01, 0.01, 0.01);
    house.rotation.y = Math.PI * -0.5;
    house.position.set(-7, -1, -2.5);
    this.group.add(house);
  }

  public setPlatform(): void {
    const platform = new Mesh(
      new BoxGeometry(3, 0.25, 4),
      new MeshStandardMaterial({ color: "white" }),
    );
    platform.position.set(0, -0.25 / 2 - 0.7, 0.25);
    this.group.add(platform);
  }

  public setBubble(): void {
    const bubble = new Mesh(
      new SphereGeometry(3, 64, 64),
      new MeshPhysicalMaterial({
        transmission: 1, // Makes the material fully transparent/glassy
        roughness: 0.0, // Smooth, highly reflective surface
        metalness: 0,
        opacity: 0,
      }),
    );
    this.group.add(bubble);
  }

  public addToScene(): void {
    this.group.rotation.set(this.rotation.x, this.rotation.y, this.rotation.z);
    this.group.position.set(this.origin.x, this.origin.y, this.origin.z);
    this.scene.add(this.group);
  }

  public setHouseDebug(): void {
    if (this.debug.active) {
      this.setHouseDebug();
      this.houseFolder = this.debug.ui.addFolder("house");
      this.houseFolder
        .add(this.group.position, "x")
        .name("houseX")
        .min(-5)
        .max(5)
        .step(0.1);
      this.houseFolder
        .add(this.group.position, "y")
        .name("houseY")
        .min(-5)
        .max(5)
        .step(0.1);
      this.houseFolder
        .add(this.group.position, "z")
        .name("houseZ")
        .min(-5)
        .max(5)
        .step(0.1);
      this.houseFolder
        .add(this.group.rotation, "x")
        .name("RotateX")
        .min(-5)
        .max(5)
        .step(0.1);
      this.houseFolder
        .add(this.group.rotation, "y")
        .name("RotateY")
        .min(-5)
        .max(5)
        .step(0.1);
      this.houseFolder
        .add(this.group.rotation, "z")
        .name("RotateZ")
        .min(-5)
        .max(5)
        .step(0.1);
      this.houseFolder
        .add(this.group.scale, "z")
        .name("scaleZ")
        .min(-5)
        .max(5)
        .step(0.1);
    }
  }
}
