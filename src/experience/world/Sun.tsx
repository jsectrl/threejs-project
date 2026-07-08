import {
  DirectionalLight,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  type Scene,
} from "three";
import Experience from "../Experience";
import type Time from "../../utils/Time";

export default class Sun {
  public experience: Experience;
  public scene: Scene;
  public sunMesh!: Mesh;
  public time: Time;
  public light!: DirectionalLight;

  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.time = this.experience.time;

    this.setSun();
  }
  public setSun(): void {
    this.light = new DirectionalLight("orange", 10);
    this.light.position.set(10, 0, 0);
    this.scene.add(this.light);

    const geometry = new SphereGeometry(1);
    const material = new MeshStandardMaterial({ color: "yellow" });
    this.sunMesh = new Mesh(geometry, material);
    this.sunMesh.position.set(10, 0, 0);
    this.scene.add(this.sunMesh);
  }

  public setPosition(): void {
    let x = 10 * Math.cos(this.time.elapsed * 0.001);
    let y = 10 * Math.sin(this.time.elapsed * 0.001);
    let z = 5 * 0;
    this.sunMesh.position.set(x, y, z);
    this.light.position.set(x, y, z);
  }
}
