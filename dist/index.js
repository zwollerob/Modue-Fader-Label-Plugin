"use strict";

const DEFAULTS = {
  label: "Fader",
  textColor: "#FFFFFF",
  backgroundColor: "#171C24",
  fontSize: 30
};

// Self-contained CommonJS display UI, run by the MODUE display host.
const uiBundle = `
module.exports = function mount(root) {
  const panel = document.createElement("div");
  const label = document.createElement("div");
  panel.style.cssText = "width:100%;height:100%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:8px 10px;overflow:hidden;";
  label.style.cssText = "width:100%;min-width:0;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:Inter,Arial,sans-serif;font-weight:700;line-height:1.15;";
  panel.appendChild(label);
  root.appendChild(panel);
  return function update(props) {
    panel.style.backgroundColor = props.backgroundColor;
    label.style.color = props.textColor;
    label.textContent = props.label;
    let size = props.fontSize;
    label.style.fontSize = size + "px";
    // Fit long labels on one line, with ellipsis as the final fallback.
    while (size > 12 && label.clientWidth > 0 && label.scrollWidth > label.clientWidth) {
      size -= 1;
      label.style.fontSize = size + "px";
    }
  };
};
`;

function sanitize(settings) {
  const config = settings || {};
  function color(value, fallback) {
    return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
  }
  const value = Number(config.fontSize);
  return {
    label: typeof config.label === "string" ? config.label.replace(/[\r\n\t]/g, " ").slice(0, 160) : DEFAULTS.label,
    textColor: color(config.textColor, DEFAULTS.textColor),
    backgroundColor: color(config.backgroundColor, DEFAULTS.backgroundColor),
    fontSize: config.fontSize == null || config.fontSize === "" || !Number.isFinite(value)
      ? DEFAULTS.fontSize : Math.round(Math.max(14, Math.min(42, value)))
  };
}

module.exports = function plugin(configuration) {
  const widget = configuration.registerDisplay({ name: "Fader Label (2x1)" });
  // SDK 2 display size is specified as rows, columns.
  widget.setSize(1, 2);
  widget.setUI(uiBundle, DEFAULTS);
  widget.addInput({
    key: "label", name: "Label text",
    description: "Name of the device, application or channel controlled by this fader.",
    defaultValue: DEFAULTS.label
  }, "string");
  widget.addColor({ key: "textColor", name: "Text color", defaultValue: DEFAULTS.textColor });
  widget.addColor({ key: "backgroundColor", name: "Background color", defaultValue: DEFAULTS.backgroundColor });
  widget.addInput({ key: "fontSize", name: "Font size", defaultValue: DEFAULTS.fontSize }, "number", {min: 14, max: 42, unit: "px"});

  function update(instance, change) {
    const settings = { ...(instance.configuration || {}) };
    // Also use the event value in case the host has not updated its snapshot yet.
    if (change && Object.prototype.hasOwnProperty.call(DEFAULTS, change.key)) {
      settings[change.key] = change.value;
    }
    instance.updateProps(sanitize(settings));
  }

  widget.registerOnInitializeHandler(instance => update(instance));
  widget.registerOnConfigurationChangeHandler((change, instance) => update(instance, change));
};
