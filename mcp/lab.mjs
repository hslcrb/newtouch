import { chromium } from "playwright";
import { FIXTURE, assertAction } from "./fixture.mjs";

export class Lab {
  #headless;
  constructor({ headless = false } = {}) { this.#headless = headless; }
  #browser;
  #context;
  #page;
  #queue = Promise.resolve();
  #run(fn) {
    const result = this.#queue.then(fn);
    this.#queue = result.catch(() => {});
    return result;
  }
  open() { return this.#run(async () => {
    if (this.#page && !this.#page.isClosed()) return this.#read();
    await this.#dispose();
    try {
      // Separate ephemeral profile, no CDP attach, no user cookies.
      this.#browser = await chromium.launch({ headless: this.#headless });
      this.#context = await this.#browser.newContext({ serviceWorkers: "block", acceptDownloads: false });
      await this.#context.route("**/*", route => route.abort());
      this.#page = await this.#context.newPage();
      this.#page.setDefaultTimeout(5000);
      await this.#page.setContent(FIXTURE, { waitUntil: "domcontentloaded" });
      return await this.#read();
    } catch (error) {
      await this.#dispose();
      throw error;
    }
  }); }
  async #read() {
    if (!this.#page || this.#page.isClosed()) throw new Error("Open the local QA lab first.");
    if (this.#page.url() !== "about:blank") throw new Error("Unexpected navigation; close the lab.");
    return { scope:"synthetic-offline-lab", count:Number(await this.#page.locator("#count").textContent()), theme:await this.#page.locator("#theme").textContent() };
  }
  inspect() { return this.#run(() => this.#read()); }
  activate(action) { return this.#run(async () => {
    assertAction(action);
    await this.#read();
    await this.#page.locator("#"+action).click();
    return this.#read();
  }); }
  close() { return this.#run(async () => { await this.#dispose(); return { closed: true }; }); }
  async #dispose() {
    const browser = this.#browser;
    this.#page = undefined;
    this.#context = undefined;
    this.#browser = undefined;
    if (browser) await browser.close();
  }
}
