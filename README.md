# MacBook Duo 页面 / macbook-duo

简体中文 · [English](README.en.md)

**用一页交互式网页展示两台电脑的对比。**

Static MacBook comparison demo.

适合用作静态网页和对比交互的小型示例。

## 项目入口

[index.html](index.html)

## 当前范围

静态网页。

---

<!-- catalog-intro-end -->
## MacBook Duo

参考 https://www.apple.com.cn/iphone-duo/ 制作的 MacBook Duo 概念展示网站。

范围：全局导航、Hello 首屏、六张重点轮播卡片、可折叠设计介绍与三机展示图，到该模块结束。没有后台、支付或真实购物功能。

直接在浏览器中打开 `index.html` 即可；也可在此目录运行 `python3 -m http.server 8765 --bind 127.0.0.1`，访问 http://127.0.0.1:8765 。无需安装依赖。

动效：首屏淡入、产品轻微滚动缩放、悬浮毛玻璃导航、模块进入视野显现、轮播平滑切换与播放/暂停、外观选项反馈。支持触摸横滑与左右方向键，适配手机屏幕及减少动态效果设置。

产品为概念设计；MacBook Duo 文案不代表已公布的产品参数。图片由内置 image_gen 创建并转为 WebP，保存在 assets/hero.webp、assets/design.webp、assets/detail.webp。银色选项使用 CSS 调色作视觉演示。Apple 图标取自参考页 SVG。原站摄影、产品视频和业务功能不包含在项目内。

## 图片生成提示词

每张使用以下公共提示加上对应段落，内置 image_gen 一次生成，无重试。

公共提示：Use case: product-mockup. Asset type: premium Apple-inspired product landing page raster artwork. Fictional Apple MacBook Duo foldable dual-screen computer. Consistent industrial design: ultra-thin space-black aluminum halves, precise silver machined edges and hinge, gently rounded corners, glass OLED screens with very thin black bezels. Photorealistic Apple-quality studio product rendering. Pure white #ffffff seamless background, no environment, no people, no props, no captions, no labels, no watermark. Screen wallpaper is rich cool blue/cyan/purple flowing macOS waves. Wide landscape composition, approximately 1536x1024 or wider.

HERO: A single complete device centered with generous clean white margin, opened in laptop posture, three-quarter front view so both full screens are visible. The bottom half is entirely a luminous touch OLED display with a tasteful macOS dock of small app icons; absolutely NO physical keyboard or separate trackpad. Top display shows the flowing wallpaper with one subtle minimal translucent app window. Delicate natural contact shadow, crisp precision metal edges, balanced dramatic but soft studio light. Product occupies about 76 percent of canvas width, fully inside frame.

DESIGN PANORAMA: Exactly THREE instances of the same device arranged side by side with clear spacing and enough white margin. Left device stands in tent posture seen at oblique angle; center device is completely unfolded flat at 180 degrees as one large wide display facing the camera upright, with the subtle central hinge seam visible; right device is opened in laptop posture with a lower touch OLED display and upper display. All three have the same dark aluminum chassis, silver edges, and blue cyan purple screen wallpapers. Absolutely no physical keyboards, no detached keyboards, no extra devices. Full bodies visible. Product catalog clarity.

DETAIL: Cinematic macro close-up of the precision metallic hinge and exceptionally thin silver machined edge of the same space-black dual-screen device. Two screen halves are slightly open at a shallow angle, tactile fine-grained aluminum, thin black glass bezels, a sliver of cool blue cyan display reflection. Focus on one finely engineered central hinge transition and parallel wafer-thin edges. Pure white seamless background. Wide landscape composition with intentional white breathing room and realistic premium studio photography. No text, no physical keyboard.
