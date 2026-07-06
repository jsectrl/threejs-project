export interface EventName {
  original: string;
  value: string;
  namespace: string;
}

type Callback = (...args: unknown[]) => unknown;

type CallbackMap = {
  [namespace: string]: {
    [event: string]: Callback[];
  };
};

export default class EventEmitter {
  private callbacks: CallbackMap;

  constructor() {
    this.callbacks = {
      base: {},
    };
  }

  public on(_names: string, callback: Callback): this | false {
    if (!_names) {
      console.warn("wrong names");
      return false;
    }

    if (!callback) {
      console.warn("wrong callback");
      return false;
    }

    const names = this.resolveNames(_names);

    names.forEach((_name) => {
      const name = this.resolveName(_name);

      if (!(this.callbacks[name.namespace] instanceof Object)) {
        this.callbacks[name.namespace] = {};
      }

      if (!(this.callbacks[name.namespace][name.value] instanceof Array)) {
        this.callbacks[name.namespace][name.value] = [];
      }

      this.callbacks[name.namespace][name.value].push(callback);
    });

    return this;
  }

  public off(_names: string): this | false {
    if (!_names) {
      console.warn("wrong name");
      return false;
    }

    const names = this.resolveNames(_names);

    names.forEach((_name) => {
      const name = this.resolveName(_name);

      if (name.namespace !== "base" && name.value === "") {
        delete this.callbacks[name.namespace];
      } else {
        if (name.namespace === "base") {
          for (const namespace in this.callbacks) {
            if (
              this.callbacks[namespace] instanceof Object &&
              this.callbacks[namespace][name.value] instanceof Array
            ) {
              delete this.callbacks[namespace][name.value];

              if (Object.keys(this.callbacks[namespace]).length === 0) {
                delete this.callbacks[namespace];
              }
            }
          }
        } else if (
          this.callbacks[name.namespace] instanceof Object &&
          this.callbacks[name.namespace][name.value] instanceof Array
        ) {
          delete this.callbacks[name.namespace][name.value];

          if (Object.keys(this.callbacks[name.namespace]).length === 0) {
            delete this.callbacks[name.namespace];
          }
        }
      }
    });

    return this;
  }

  public trigger(_name: string, _args?: unknown[]): unknown | false {
    if (!_name) {
      console.warn("wrong name");
      return false;
    }

    let finalResult: unknown = undefined;
    const args = Array.isArray(_args) ? _args : [];

    const resolved = this.resolveName(this.resolveNames(_name)[0]);

    if (resolved.namespace === "base") {
      for (const namespace in this.callbacks) {
        const callbacks = this.callbacks[namespace]?.[resolved.value];

        if (Array.isArray(callbacks)) {
          callbacks.forEach((callback) => {
            const result = callback(...args);

            if (finalResult === undefined) {
              finalResult = result;
            }
          });
        }
      }
    } else {
      if (resolved.value === "") {
        console.warn("wrong name");
        return this;
      }

      const callbacks = this.callbacks[resolved.namespace]?.[resolved.value];

      if (Array.isArray(callbacks)) {
        callbacks.forEach((callback) => {
          const result = callback(...args);

          if (finalResult === undefined) {
            finalResult = result;
          }
        });
      }
    }

    return finalResult;
  }

  private resolveNames(_names: string): string[] {
    let names = _names;
    names = names.replace(/[^a-zA-Z0-9 ,/.]/g, "");
    names = names.replace(/[,/]+/g, " ");
    return names.split(" ").filter(Boolean);
  }

  private resolveName(name: string): EventName {
    const parts = name.split(".");

    return {
      original: name,
      value: parts[0],
      namespace: parts.length > 1 && parts[1] !== "" ? parts[1] : "base",
    };
  }
}
