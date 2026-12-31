"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const plugin = require("../dist/index.js");

function mock() {
  const fields = {};
  const widget = {
    setSize(...size) { this.size = size; return this; },
    setUI(bundle, initial) { this.bundle = bundle; this.initial = initial; return this; },
    addInput(field) { fields[field.key] = field; return this; },
    addColor(field) { fields[field.key] = field; return this; },
    registerOnInitializeHandler(handler) { this.initialize = handler; return this; },
    registerOnConfigurationChangeHandler(handler) { this.change = handler; return this; }
  };
  plugin({ registerDisplay(props) { widget.props = props; return widget; } });
  return { widget, fields };
}
function instance(configuration) {
  return { configuration, updateProps(value) { this.props = value; } };
}

test("registers exactly one row and two columns, defaults and four widget fields", () => {
  const { widget, fields } = mock();
  assert.deepEqual(widget.size, [1, 2]);
  assert.deepEqual(Object.keys(fields), ["label", "textColor", "backgroundColor", "fontSize"]);
  assert.equal(widget.initial.label, "Fader");
});
test("initialization and edits are independent across instances", () => {
  const { widget } = mock();
  const a = instance({ label: "Microphone", textColor: "#EEFF33", fontSize: 24 });
  const b = instance({ label: "Spotify" });
  widget.initialize(a);
  widget.initialize(b);
  assert.equal(a.props.label, "Microphone");
  assert.equal(b.props.label, "Spotify");
  assert.equal(a.props.textColor, "#EEFF33");
  widget.change({ key: "label", value: "Hardware OUT A1" }, a);
  assert.equal(a.props.label, "Hardware OUT A1");
  assert.equal(b.props.label, "Spotify");
  widget.change({ key: "label", value: "" }, a);
  assert.equal(a.props.label, "");
});
test("invalid settings use safe defaults and font is bounded", () => {
  const { widget } = mock();
  const i = instance({label: 2, textColor: "bad", backgroundColor: "#123456", fontSize: 100});
  widget.initialize(i);
  assert.deepEqual(i.props, {label:"Fader",textColor:"#FFFFFF",backgroundColor:"#123456",fontSize:42});
});
test("UI mounts and updates text safely, colors and long-label font size", () => {
  const { widget } = mock();
  function element() {
    return {
      style: {}, children: [], textContent: "",
      appendChild(child) { this.children.push(child); },
      get clientWidth() { return 220; },
      get scrollWidth() { return this.textContent.length * parseInt(this.style.fontSize || "30", 10) * 0.6; }
    };
  }
  const root = element();
  const context = { module: { exports: {} }, document: { createElement: element } };
  vm.runInNewContext(widget.bundle, context);
  const update = context.module.exports(root);
  update({label:"Discord", textColor:"#FFFFFF", backgroundColor:"#171C24", fontSize:30});
  const panel = root.children[0];
  const label = panel.children[0];
  assert.equal(label.textContent, "Discord");
  assert.equal(label.style.fontSize,"30px");
  update({label:"<b>Long label for hardware output</b>", textColor:"#ABCDEF",backgroundColor:"#111111",fontSize:42});
  assert.equal(label.textContent,"<b>Long label for hardware output</b>");
  assert.equal(label.style.color,"#ABCDEF");
  assert.equal(panel.style.backgroundColor,"#111111");
  assert.ok(parseInt(label.style.fontSize,10) < 42);
});
