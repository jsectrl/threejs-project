import {
  BoxGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  MeshPhysicalMaterial,
  Scene,
  SphereGeometry,
  PointLight,
} from "three";
import Experience from "../Experience";
import Resources from "../Resources";
import type Debug from "../../utils/Debug";
import type GUI from "lil-gui";

export default class House {
  public experience!: Experience;
  public scene!: Scene;
  public canvas!: HTMLCanvasElement;
  public resources!: Resources;
  public houseModel!: any;
  public group: Group;
  public debug!: Debug;
  public houseFolder!: GUI;

  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.canvas = this.experience.canvas;
    this.resources = this.experience.resources;
    this.houseModel = this.resources.items.houseModel;
    this.group = new Group();
    this.debug = this.experience.debug;

    if (this.debug.active) {
      this.houseFolder = this.debug.ui.addFolder("house");
    }

    this.setHouseModel();
    this.setPlatform();
    this.setBubble();
    this.addToScene();
  }

  public setHouseModel(): void {
    const house = this.houseModel.scene;
    house.traverse((child: any) => {
      if (child instanceof Mesh) {
        child.material.emissive.set(child.material.color);
        child.material.emissiveIntensity = 0;
        child.castShadow = false;
      }
    });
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
      }),
    );
    this.group.add(bubble);
  }

  public addToScene(): void {
    this.scene.add(this.group);
  }
}
