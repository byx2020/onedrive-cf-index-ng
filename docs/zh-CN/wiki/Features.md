# 受密码保护的文件夹
现在你可以用密码保护某个文件夹或目录。

**注意**：此功能只保护文件的实际内容；不知道密码的用户仍然可以通过搜索功能获知文件名。请不要在文件名中包含敏感信息。使用此功能前，请务必阅读本页末尾的“注意事项”。

https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/a78906c6-0cd6-4f35-9c4d-dee0d3989d1f

**方法**
- 在 `config/site.config.js` 的 `protectedRoutes`（数组）中声明受保护文件夹的路径。
- 创建一个纯文本文件，文件名必须逐字符为 `.password`（必须使用这个名称），并将该文件移动到要设置密码保护的文件夹下。
- 使用文本编辑器（如 VS Code 或记事本）打开 `.password` 文件，将密码以纯文本格式保存在其中。
- 最后，确保 Cloudflare 已重新部署项目，使网站加载最新的受保护文件夹配置（通常会自动完成）。

**详情**

如果你不清楚 `protectedRoutes` 中应该填写什么，这里有一个示例。

假设我们有以下文件夹结构：
```
.
├── 📕 Books
│   └── ...
├── 🌞 Private folder
│   ├── this-is-public
│   └── u-need-a-password   <-- this is the folder to protect
├── 🍡 Genshin PV
│   └── ...
└── README.md
```
我们想为 `/u-need-a-password` 目录设置密码保护，因此需要在 `protectedRoutes` 中填写从根目录开始的绝对路径。

```
"protectedRoutes": [
  "/🌞 Private folder/u-need-a-password",
],
```
如果要再添加一条路由，只需将它加入数组的下一项。

```
"protectedRoutes": [
  "/🌞 Private folder/u-need-a-password",
   "/another/route/for/me/to/protect",
],
```
如果你没有需要密码保护的目录，想禁用此功能，只需给 `protectedRoutes` 传入空数组 `[]`。

```
"protectedRoutes": [],
```
如果你不确定是否需要加密密码，不必加密。把*纯文本*密码放进 `.password` 即可。你在 `.password` 中保存的内容，就是进入受保护目录时使用的密码。

![dot-password-file](https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/9b361fdd-2778-4e49-b984-81b7925bf9b0)


**注意事项**

是的，所有看似安全的保护机制都有代价。

受保护目录下文件的直接链接可以携带 URL 参数 `&odpt=<hashed_token>` 进行分享（可通过 `Copy direct link` 按钮复制该链接），如果你确实想这样做的话：

```
https://pan.lyc8503.site/api/raw?path=/Demo/%F0%9F%98%8EAnother%20Private%20Folder%20Password%20123/%E5%AD%A6%E4%B9%A0%E8%B5%84%E6%96%99.mp4&odpt=a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3
```
这是否会暴露你的密码、受保护文件、个人信息等，目前都未可知。使用风险由你自行承担。

我个人无法保证这种保护牢不可破、绝对安全。因此，**我不建议用这种方法保护敏感信息**。你可以把它当作额外一层障碍，用来挡住不想分享的对象，只把文件分享给你希望分享的人。
