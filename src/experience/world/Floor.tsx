import { Mesh, MeshStandardMaterial, PlaneGeometry, Scene } from "three";
import Experience from "../Experience";

export default class Floor {
  public experience!: Experience;
  public scene!: Scene;
  public canvas!: HTMLCanvasElement;

  constructor() {
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.canvas = this.experience.canvas;
    this.setFloor();
  }

  public setFloor(): void {
    const geometry = new PlaneGeometry(50, 50);
    const material = new MeshStandardMaterial({ color: "#204a59" });
    const plane = new Mesh(geometry, material);
    plane.rotation.x = Math.PI * -0.5;
    this.scene.add(plane);
  }
}
