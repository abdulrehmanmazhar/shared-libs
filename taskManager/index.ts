import type { ITaskInstance } from "../types";

export class Task implements ITaskInstance {
  id: string = crypto.randomUUID();
  name: string = "unnamed-task";
  feedbackScope: ITaskInstance["feedbackScope"] = "global";
  status: ITaskInstance["status"] = "queued";
  createdAt: Date = new Date();
  priority: ITaskInstance["priority"] = "normal";
  intensity: ITaskInstance["intensity"] = "medium";
  progress: number = 0;
  retries: number = 0;
  maxRetries: number = 5;
  message: string = "";
  error: string | null = null;
  constructor(task: Partial<ITaskInstance>) {
    this.id = task.id || crypto.randomUUID();
    this.name = task.name || "unnamed-task";
    this.feedbackScope = task.feedbackScope || "global";
    this.status = task.status || "queued";
    this.createdAt = task.createdAt || new Date();
    this.priority = task.priority || "normal";
    this.intensity = task.intensity || "medium";
    this.progress = task.progress || 0;
    this.retries = task.retries || 0;
    this.maxRetries = task.maxRetries || 5;
    this.message = task.message || "";
    this.error = task.error || null;
  }

  start = async (taskArgs: any) => {
    console.log(taskArgs);
    this.status = "queued";
    return Promise.resolve();
  };
  pause = async (taskArgs: any) => {
    console.log(taskArgs);
    this.status = "paused";
    return Promise.resolve();
  };
  resume = async (taskArgs: any) => {
    console.log(taskArgs);
    this.status = "queued";
    return Promise.resolve();
  };
  cancel = async (taskArgs: any) => {
    console.log(taskArgs);
    this.status = "canceled";
    return Promise.resolve();
  };
}

export class TaskManager {
  private static tasks: Record<string, Partial<ITaskInstance>> = {};
  private static taskQueue: ITaskInstance[];

  static registerTask(
    task: ITaskInstance["name"],
    defaults: Partial<ITaskInstance>,
  ) {
    TaskManager.tasks[task] = defaults;
  }

  static updateTaskQueue(task: ITaskInstance) {
    if (!TaskManager.taskQueue.find((t) => t.id === task.id)) {
      TaskManager.taskQueue.push(task);
    } else {
      TaskManager.taskQueue = TaskManager.taskQueue.map((t) =>
        t.id === task.id ? task : t,
      );
    }

    // send feedback to renderer process about task queue update
  }

  static async initiateTask(
    task: ITaskInstance["name"],
    taskArgs: unknown,
    optionalArgs?: Partial<ITaskInstance>,
  ) {
    try {
      if (!TaskManager.tasks[task]) {
        throw new Error(`Task ${task} not registered`);
      }
      // TaskManager.tasks[task](taskArgs, optionalArgs);
      const taskInstance = new Task({ ...optionalArgs, name: task });
      await taskInstance.start(taskArgs);
    } catch (error) {
      throw error;
    }
  }

  static getRegisteredTasks() {
    return Object.keys(TaskManager.tasks);
  }

  static async cancelTask(id: string) {
    // find task by id and cancel it
  }

  static async pauseTask(id: string) {
    // find task by id and pause it
  }

  static async resumeTask(id: string) {
    // find task by id and resume it
  }
}

const registeredTasks = [
  {
    name: "import-quiz",
    defaults: {
      feedbackScope: "component:ExportQuiz",
      priority: "normal",
      intensity: "medium",
      retries: 0,
      maxRetries: 5,
      async start() {
        console.log("started");
        this.status = "queued";
        return Promise.resolve();
      },
      async pause() {
        console.log("paused");
        this.status = "paused";
        return Promise.resolve();
      },
      async resume() {
        console.log("queued");
        this.status = "queued";
        return Promise.resolve();
      },
      async cancel() {
        console.log("canceled");
        this.status = "canceled";
        return Promise.resolve();
      },
    } as Partial<ITaskInstance>,
  },
  {
    name: "export-quiz",
    defaults: {
      feedbackScope: "component:ExportQuiz",
      priority: "normal",
      intensity: "medium",
      retries: 0,
      maxRetries: 5,
      async start() {
        console.log("started");
        this.status = "queued";
        return Promise.resolve();
      },
      async pause() {
        console.log("paused");
        this.status = "paused";
        return Promise.resolve();
      },
      async resume() {
        console.log("queued");
        this.status = "queued";
        return Promise.resolve();
      },
      async cancel() {
        console.log("canceled");
        this.status = "canceled";
        return Promise.resolve();
      },
    } as Partial<ITaskInstance>,
  },
  {
    name: "sync-data",
    defaults: {
      feedbackScope: "component:ExportQuiz",
      priority: "normal",
      intensity: "medium",
      retries: 0,
      maxRetries: 5,
      async start() {
        console.log("started");
        this.status = "queued";
        return Promise.resolve();
      },
      async pause() {
        console.log("paused");
        this.status = "paused";
        return Promise.resolve();
      },
      async resume() {
        console.log("queued");
        this.status = "queued";
        return Promise.resolve();
      },
      async cancel() {
        console.log("canceled");
        this.status = "canceled";
        return Promise.resolve();
      },
    } as Partial<ITaskInstance>,
  },
  {
    name: "backup-data",
    defaults: {
      feedbackScope: "component:ExportQuiz",
      priority: "normal",
      intensity: "medium",
      retries: 0,
      maxRetries: 5,
      async start() {
        console.log("started");
        this.status = "queued";
        return Promise.resolve();
      },
      async pause() {
        console.log("paused");
        this.status = "paused";
        return Promise.resolve();
      },
      async resume() {
        console.log("queued");
        this.status = "queued";
        return Promise.resolve();
      },
      async cancel() {
        console.log("canceled");
        this.status = "canceled";
        return Promise.resolve();
      },
    } as Partial<ITaskInstance>,
  },
  {
    name: "restore-data",
    defaults: {
      feedbackScope: "component:ExportQuiz",
      priority: "normal",
      intensity: "medium",
      retries: 0,
      maxRetries: 5,
      async start() {
        console.log("started");
        this.status = "queued";
        return Promise.resolve();
      },
      async pause() {
        console.log("paused");
        this.status = "paused";
        return Promise.resolve();
      },
      async resume() {
        console.log("queued");
        this.status = "queued";
        return Promise.resolve();
      },
      async cancel() {
        console.log("canceled");
        this.status = "canceled";
        return Promise.resolve();
      },
    } as Partial<ITaskInstance>,
  },
];

for (const task of registeredTasks) {
  TaskManager.registerTask(task.name, task.defaults);
}
console.log("Registered Tasks: ", TaskManager.getRegisteredTasks());
