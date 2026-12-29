# DENIM CO.

面向海外采购商的双语 B2B 牛仔布工厂网站。SvelteKit 2 + Svelte 5 + Tailwind CSS 4，静态预渲染，可部署至 Vercel。

## 运行

使用 Node.js 22 或更高版本：

```sh
npm ci
npm run dev
```

访问终端显示的本地地址。默认英文；右上角可切换中文。所有 12 款面料均有独立详情页，可直接打开或刷新。

## 功能

- 首页、产品中心、12 个产品详情、工厂介绍、关于我们、联系页、询价页，共 18 个页面。
- 中英文切换，并在浏览器中保存语言偏好。
- 按关键词（中英文名称、编号、成分）、分类、颜色、重量、弹力组合筛选；支持重量排序、清空筛选与空结果提示。
- 多产品询价清单，支持去重、移除、数量调整，并在当前浏览器保存。
- 样品申请与报价咨询两种模式，支持从详情页跳转至样品申请。
- 询价与联系表单必填校验、邮箱格式校验、演示确认、重新填写。
- 桌面、平板与手机断点适配；手机折叠菜单；键盘焦点、跳至正文、状态提示及减少动效设置。
- 产品保留本地 SVG 演示纹理；首页与关于页面使用 Pexels 牛仔参考摄影，并保留本地示意图作为加载失败备用。

## 明确的演示边界

DENIM CO. 是临时品牌。全部产品参数、起订量及工厂流程均为演示；SVG 图像不是实物或厂房照片。Pexels 照片为参考素材，不代表本厂产品、库存或实际厂房。没有声明真实产能、设备、认证、公司历史、客户、地址或交期。再生成分产品不代表已获可持续认证。

表单没有后端，也不调用邮件、CRM、支付、样品发货或分析服务。参考图片通过 Pexels 图片 CDN 加载，使用 no-referrer；这些图片请求不包含表单信息。提交只在页面显示模拟确认；模拟编号不是正式询盘编号。姓名、邮箱、公司及留言不会保存到 localStorage 或上传。只有语言偏好与产品清单保存在浏览器。

## 检查

```sh
npm run check
npm run build
npm test
```

测试在生产构建后运行，覆盖产品数据、组合筛选、边界、排序、询价清单、存储恢复与禁用存储、18 个静态页面、全部内部链接和资源、详情参数及表单标记。基础测试不替代真实设备视觉验收。GitHub Actions 另外安装 Playwright 并执行 `tests/browser.mjs`，检查桌面、平板和手机视口的导航、语言恢复、组合筛选、询价清单、样品模式、表单模拟提交、深层链接、横向溢出、运行时错误及意外出站请求。

### 浏览器验收

1. 在桌面、平板和手机视口打开首页，检查导航与手机菜单。
2. 切换中文，访问产品详情并刷新，确认语言恢复。
3. 搜索 DC-001、经典靛蓝、lyocell；再测试多个筛选组合、零结果与清空。
4. 连续添加同款产品，确认清单不重复；添加其他产品，修改数量、移除并刷新。
5. 从详情申请样品，确认样品模式；在询价页点击页脚的样品入口，确认模式切换。
6. 提交空表单和无效邮箱，确认浏览器阻止；填写演示信息、勾选确认，完成模拟提交。
7. 检查联系表单、FAQ、详情纹理切换以及全部导航。
8. 部署后直接打开每个详情深层链接，并在手机浏览器测试。

## Vercel 部署

仓库根目录应包含本文件、package.json 和 vercel.json。导入 GitHub 仓库，框架选 SvelteKit；构建命令 `npm run build`，输出目录保持框架默认值，不要手动填写 `build`。本地构建输出 `build`；Vercel 环境下适配器自动生成 `.vercel/output`。不需要环境变量。部署后确认 Deployment Protection 不要求访问者登录，才能把网址分享给外部访客。

也可以在已授权的本地终端运行：

```sh
npx vercel --prod
```

本项目不包含任何账户凭据或部署令牌。GitHub/Vercel 发布状态以实际成功回执为准，不能以本地构建成功代替上线成功。

## 正式上线前替换

- `src/lib/products.js`：替换实际面料、参数、起订量及成分。
- `static/images/`：替换取得授权的实物与厂房图片，同步修改演示标签。
- `src/routes/factory/+page.svelte` 和 `about/+page.svelte`：补充真实工厂情况。
- `src/routes/contact/+page.svelte`：补充已核实的联系方式和厂址。
- 配置真正的服务端询价系统、防滥用措施、隐私政策及收件人；配置完毕前保留模拟提示。
- 核实认证、测试报告、贸易条款、样品政策和交期后再发布。

## Project structure

- `src/routes/`: prerendered SvelteKit pages and product-detail routes.
- `src/lib/products.js`: bilingual illustrative catalog and filtering logic.
- `src/lib/stores.js`: language, inquiry list and browser persistence.
- `src/lib/components/`: shared product cards and SVG icons.
- `src/app.css`: Tailwind import, design tokens, responsive layout and interactions.
- `static/images/`: locally generated illustrative SVG assets and fallbacks.
- `src/lib/photographs.js`: reference photo URLs, authors and source pages.
- `tests/`: data, shortlist and production-output checks.
- `.github/workflows/check.yml`: build and validation in GitHub Actions.

## Reference photography

All photographs are reference stock images, not DENIM CO. product photography.

- Antoni Shkraba, denim folds: https://www.pexels.com/photo/blue-denim-textile-in-close-photography-6843240/
- Antoni Shkraba, denim seam: https://www.pexels.com/photo/blue-denim-fabric-with-seam-in-close-up-photography-6843232/
- Viktorya Sergeeva, stacked denim: https://www.pexels.com/photo/denim-textile-in-stacks-10133275/
- License: https://www.pexels.com/license/
