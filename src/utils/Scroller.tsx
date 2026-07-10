import EventEmitter from "./EventEmitter";

export default class Scroller extends EventEmitter {
  public yScroll = 0;

  constructor() {
    super();

    window.addEventListener("scroll", () => {
      this.yScroll = window.scrollY;
      this.trigger("scroll");
    });
  }
}
