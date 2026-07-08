import {
  DirectionalLight,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  type Scene,
} from "three";
import Experience from "../Experience";
import type Time from "../../utils/Time";

export default class Moon {
  public experience: Experience;
  public scene: Scene;
  public moonMesh!: Mesh;
  public time: Time;
  public light!: DirectionalLight;

  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.time = this.experience.time;

    this.setMoon();
  }
  public setMoon(): void {
    this.light = new DirectionalLight("purple", 10);
    this.light.position.set(0, 0, 10);
    this.scene.add(this.light);

    const geometry = new SphereGeometry(1);
    const material = new MeshStandardMaterial({ color: "blue" });
    this.moonMesh = new Mesh(geometry, material);
    this.moonMesh.position.set(-5, 0, 0);
    this.scene.add(this.moonMesh);
  }

  public setPosition(): void {
    let x = -10 * Math.cos(this.time.elapsed * 0.001);
    let y = -10 * Math.sin(this.time.elapsed * 0.001);
    let z = -5 * 0;
    this.moonMesh.position.set(x, y, z);
    this.light.position.set(x, y, z);
  }
}
