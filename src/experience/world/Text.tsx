import { Mesh, MeshStandardMaterial, Scene } from "three";
import { TextGeometry } from "three/examples/jsm/Addons.js";
import Experience from "../Experience";

export default class Text {
  public experience: Experience;
  public scene: Scene;
  public font: any;
  public mesh!: Mesh;

  constructor(font: any) {
    this.font = font;
    this.experience = new Experience();
    this.scene = this.experience.scene;
    this.setText();
  }

  public setText(): void {
    const geometry = new TextGeometry("ProShield", {
      font: this.font,
      size: 0.7,
      depth: 0.5,
      curveSegments: 12,
    });
    geometry.computeBoundingBox();
    geometry.center();
    const material = new MeshStandardMaterial({ color: "#" });
    this.mesh = new Mesh(geometry, material);
    this.mesh.position.set(0, 1, 2.5);
    this.scene.add(this.mesh);
  }

  public lift(): void {
    this.mesh.position.y =
      1 + (this.experience.scroller.yScroll / this.experience.sizes.height) * 4;
  }
}
