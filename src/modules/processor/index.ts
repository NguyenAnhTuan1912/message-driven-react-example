import { nanoid } from "nanoid";

export interface Listener<S = any> {
  (state: S, payload?: any): any;
}

export interface StateSetter<S = any> {
  (state: S): any;
}

export interface StateGetter<S = any> {
  (): S;
}

export type TCreateCommandParams = {
  name?: string;
  onComplete?: () => void;
  onError?: (reason?: string) => void;
};

export type TMessage = {
  command: Command;
  payload?: any;
};

export class Command {
  public id: string;
  public name?: string;
  public onComplete?: () => void;
  public onError?: (reason?: string) => void;

  constructor(name?: string) {
    this.id = nanoid();
    this.name = name;
  }

  public setOnCompleteHandler(onComplete: () => void) {
    this.onComplete = onComplete;
    return this;
  }

  public setOnErrorHandler(onError: (reason?: string) => void) {
    this.onError = onError;
    return this;
  }
}

export class Processor<S = any> {
  protected msgQueue: Array<TMessage>;
  protected listenersById: Map<string, Listener | null>;
  protected stateSetter: StateSetter<S>;
  protected stateGetter: StateGetter<S>;
  private timer?: ReturnType<typeof setTimeout>;

  constructor(stateGetter: StateGetter<S>, stateSetter: StateSetter<S>) {
    this.listenersById = new Map();
    this.msgQueue = [];
    this.stateGetter = stateGetter;
    this.stateSetter = stateSetter;
  }

  static createCommand(params?: TCreateCommandParams) {
    const name = (params && params.name) || "";
    const cmd = new Command(name);

    if (params && params.onComplete) {
      cmd.setOnCompleteHandler(params.onComplete);
    }

    if (params && params.onError) {
      cmd.setOnErrorHandler(params.onError);
    }

    return cmd;
  }

  protected run() {
    let msg = this.msgQueue.shift();
    while (msg) {
      try {
        const listener = this.listenersById.get(msg.command.id);

        if (!listener)
          throw new Error(
            `Cannot find listener for the command [${msg.command.name || "Unknown"}] (id: ${msg.command.id})`,
          );

        let newData = listener(this.stateGetter(), msg.payload);
        if (newData) {
          this.stateSetter(newData);
        }

        if (msg.command.onComplete) {
          msg.command.onComplete();
        }
      } catch (error: any) {
        if (msg.command.onError) {
          msg.command.onError(error.message);
        }
        continue;
      }

      msg = this.msgQueue.shift();
    }
  }

  public registerListener(cmd: Command, listener: Listener<S>) {
    this.listenersById.set(cmd.id, listener);

    let that = this;

    return function () {
      that.listenersById.set(cmd.id, null);
    };
  }

  public sendMessage(cmd: Command, payload?: any) {
    this.msgQueue.push({ command: cmd, payload });

    if (this.timer) clearTimeout(this.timer);
    let that = this;
    this.timer = setTimeout(() => {
      that.run();
    }, 0);
  }
}
