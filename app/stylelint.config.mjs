export default {
  rules: {
    "selector-class-pattern": null,
    "custom-property-pattern": null,
    // vh はモバイルのブラウザでツールバーが引っ込んだときの高さになる。dvh・svh・lvh を使い分ける
    "unit-disallowed-list": ["vh"],
    "plugin/no-unsupported-browser-features": [
      true,
      {
        severity: "error",
        ignorePartialSupport: true,
        ignore: [
          "css3-cursors",
          "css3-cursors-grab",
          "css-touch-action",
          "text-size-adjust",
        ],
      },
    ],
  },
  plugins: ["stylelint-no-unsupported-browser-features"],
  extends: ["stylelint-config-standard"],
};
