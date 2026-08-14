import EventEmitter from "./EventEmitter";

export default class Scroller extends EventEmitter {
  public currentPage = 0;
  public angle = 0;

  constructor() {
    super();

    const frontpanel = document.querySelector<HTMLElement>(".frontpanel");

    frontpanel?.addEventListener("scroll", () => {
      this.currentPage = Math.floor(
        frontpanel.scrollLeft / frontpanel.clientWidth,
      );
      this.angle = (frontpanel.scrollLeft - 4) / (4 * frontpanel.clientWidth);
      this.trigger("scroll");
    });
  }
}
