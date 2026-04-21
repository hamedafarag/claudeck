// @vitest-environment happy-dom
import { describe, it, expect, beforeEach, afterEach } from "vitest";

beforeEach(async () => {
  const el = document.createElement("claudeck-add-project");
  document.body.appendChild(el);
  await import("../../../public/js/components/add-project-modal.js");
});

afterEach(() => {
  document.body.innerHTML = "";
});

describe("claudeck-add-project", () => {
  it("renders the modal overlay", () => {
    const overlay = document.getElementById("add-project-modal");
    expect(overlay).not.toBeNull();
  });

  it("starts hidden", () => {
    const overlay = document.getElementById("add-project-modal");
    expect(overlay.classList.contains("hidden")).toBe(true);
  });

  it("has a folder breadcrumb", () => {
    expect(document.getElementById("folder-breadcrumb")).not.toBeNull();
  });

  it("has a folder list", () => {
    expect(document.getElementById("folder-list")).not.toBeNull();
  });

  it("has a project name input", () => {
    expect(document.getElementById("add-project-name")).not.toBeNull();
  });

  it("has a confirm button", () => {
    expect(document.getElementById("add-project-confirm")).not.toBeNull();
  });

  it("has a typed path input and Go button", () => {
    expect(document.getElementById("folder-path-input")).not.toBeNull();
    expect(document.getElementById("folder-path-go")).not.toBeNull();
  });

  it("has a recents container (hidden by default)", () => {
    const el = document.getElementById("folder-recents");
    expect(el).not.toBeNull();
    expect(el.classList.contains("hidden")).toBe(true);
  });

  it("has a new-folder toggle that starts visible", () => {
    const toggle = document.getElementById("folder-new-toggle");
    const toggleRow = document.getElementById("folder-new-toggle-row");
    expect(toggle).not.toBeNull();
    expect(toggleRow).not.toBeNull();
    expect(toggleRow.classList.contains("hidden")).toBe(false);
  });

  it("has a new-folder row that starts hidden", () => {
    const row = document.getElementById("folder-new-row");
    expect(row).not.toBeNull();
    expect(row.classList.contains("hidden")).toBe(true);
    expect(document.getElementById("folder-new-name")).not.toBeNull();
    expect(document.getElementById("folder-new-create")).not.toBeNull();
    expect(document.getElementById("folder-new-cancel")).not.toBeNull();
  });

  it("has an inline message area that starts hidden", () => {
    const msg = document.getElementById("add-project-message");
    expect(msg).not.toBeNull();
    expect(msg.classList.contains("hidden")).toBe(true);
  });

  it("close button hides the modal", () => {
    const overlay = document.getElementById("add-project-modal");
    const closeBtn = document.getElementById("add-project-close");

    overlay.classList.remove("hidden");
    closeBtn.click();
    expect(overlay.classList.contains("hidden")).toBe(true);
  });

  it("clicking backdrop hides the modal", () => {
    const overlay = document.getElementById("add-project-modal");
    overlay.classList.remove("hidden");

    overlay.dispatchEvent(new Event("click", { bubbles: true }));
    expect(overlay.classList.contains("hidden")).toBe(true);
  });

  it("clicking inside modal does not hide it", () => {
    const overlay = document.getElementById("add-project-modal");
    overlay.classList.remove("hidden");

    const modal = overlay.querySelector(".modal");
    modal.click();
    expect(overlay.classList.contains("hidden")).toBe(false);
  });
});
