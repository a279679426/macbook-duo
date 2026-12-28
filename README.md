# MacBook Duo · 双屏概念机

**简体中文** · [English](README.en.md) · [项目详情](https://a279679426.github.io/macbook-duo.html)

## 怎么用原生 JavaScript 做双屏笔记本概念页的外观切换？

用单页交互展示一台可折叠双屏笔记本。六张特性卡、滚动动效和外观选项分别演示产品信息的不同层次。

## 快速开始

直接打开 `index.html` 即可测试导航和交互。当前仓库未包含产品渲染图，图片区域会缺图。

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

也可以用上面的命令启动本地服务，访问 http://127.0.0.1:8765。用方向键或触摸横滑切换卡片，再切换外观选项。

## 使用说明

打开本地概念页，检查了页面和按钮。仓库不含三张产品渲染图，无法复现完整视觉效果。

完整展示需要 `assets/hero.webp`、`assets/design.webp` 和 `assets/detail.webp`。页面只演示交互，产品参数为概念设定，无购买功能。

## 相关文件

[index.html](index.html) · [styles.css](styles.css) · [script.js](script.js) · [署名](NOTICE.txt)
