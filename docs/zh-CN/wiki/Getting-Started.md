## 前置条件

- 一个 GitHub 账户
- 一个 Cloudflare 账户（免费套餐足以满足本项目的使用需求）
- 15 分钟时间
- [可选] 一个域名，如果你想通过 CNAME 使用自定义域名

*Cloudflare 一直在更新 Workers 控制台的界面，因此你看到的界面可能与小图不完全一致，但需要执行的步骤保持不变。*

## 步骤
1. 将[本仓库](https://github.com/lyc8503/onedrive-cf-index-ng) fork 到你的账户下。*（fork 之前也许可以顺便点个 Star？:3）*

   <img src="https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/e327ac9d-2e0b-4111-be6c-0ea5028d9a6e" alt="fork" width="1024"/>

   所有选项保持默认即可；如果想改仓库名称，也可以自行修改。

   <img src="https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/dc3e2e94-623c-47d5-a52f-04b2cec1d4d5" alt="options" width="1024"/>

2. 编辑 `config/site.config.js`，按需修改配置项。
   
   基本上，如果你是有管理员权限的 OneDrive 国际版用户，**只需要修改 `userPrincipalName` 和 `baseDirectory`，项目就能运行。**
   
   不过，你也可以通读 `config/site.config.js`，看看是否要自定义页面。
   
   如果你使用的是 OneDrive 世纪互联，或者在你的组织中不具备管理员权限，请查阅文档了解更多信息。
   
   更多文档：https://github.com/lyc8503/onedrive-cf-index-ng/wiki/Configurations

3. 登录 Cloudflare，进入 `Workers & Pages - Overview`，创建一个新应用。

   <img src="https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/54221ad7-9d9e-4de7-8fdf-56e24db719e1" alt="cloudflare" width="1024"/>

   选择 `Pages`，然后点击 `Connect to Git` 按钮。

   <img src="https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/efa3419e-3e84-48eb-992a-5b9120e7233e" alt="pages" width="1024"/>
   
   通过 OAuth 将你的 GitHub 账户连接到 Cloudflare，并授予其访问你 fork 的仓库的权限。选择你 fork 后的仓库继续。

   <img src="https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/31e02e1b-50c9-4bd0-b335-0ace3b09a168" alt="git" width="1024"/>
   
   选择 `Next.js` 框架预设，其他选项保持默认，然后点击 `Save and Deploy`。
   
   <img src="https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/528644e7-cc8f-4f07-9f41-6c9db2117684" alt="git" width="1024"/>
   
   等待构建完成，大约需要 2 分钟。完成后点击 `Continue to project`。
   
   <img src="https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/6d5e73ff-9184-420c-89ef-fbabb2e71e21" alt="git" width="1024"/>

   现在访问 Cloudflare 提供的域名（`xxx.pages.dev`）时，应该会看到类似 `Error: Could not access built-in Node.js modules. Please make sure that your Cloudflare Pages project has the 'nodejs_compat' compatibility flag set.` 的报错。
   
   因此，我们继续完成下面的配置。

4. 修改设置并绑定 KV 存储

   进入 `Settings - Functions - Compatibility flags`，为 `Production compatibility flags` 设置 `nodejs_compat`。（直接输入 “nodejs_compat” 并保存即可；该选项[可能不在](https://github.com/lyc8503/onedrive-cf-index-ng/issues/50#issuecomment-2830405853)下拉菜单中。）

   <img src="https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/3ebf6df9-d674-4188-9d4d-b5b3d6184ac6" alt="func" width="1024"/>

   <img src="https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/c33c0dd2-6208-414d-9cb5-814214f8511a" alt="compatibility" width="1024"/>
   
   最后，你还需要绑定一个 KV 存储。
   
   进入 `Workers & Pages - KV`，创建一个 KV 存储，名称可以随意选择。

   <img src="https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/df2a3137-4f8d-4fd9-b81c-69cc665cb21a" alt="kv" width="1024"/>

   回到你的 Pages 配置页面（`Workers & Pages - Overview - <YOUR_PROJ_NAME> - Settings - Functions`）

   <img src="https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/87939c95-1387-4623-946a-5956538d9020" alt="func" width="1024"/>

   将创建的 KV 存储绑定到项目，并将 `Variable name` 设置为 `ONEDRIVE_CF_INDEX_KV`。

   与上一步不同，这里的 **`Variable name`** **必须**是 **`ONEDRIVE_CF_INDEX_KV`**，[否则无法正常工作](https://github.com/lyc8503/onedrive-cf-index-ng/issues/40)。
   
   <img src="https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/d0044b06-b837-4edf-9f6a-b7fdad31b394" alt="bind" width="1024"/>

   现在所有配置都已完成！你可以像下面这样在 Cloudflare 控制台手动触发一次重新部署，也可以随便修改 GitHub 仓库中的某个文件来触发部署，使新配置生效。
   
   <img src="https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/e5a46ebe-c271-4ae2-9091-5473f71c3d7e" alt="bind" width="1024"/>

5. 现在访问 `<YOUR_PROJ_NAME>-xxx.pages.dev` 域名，你将看到引导你设置账户的向导。
   
   <img src="https://github.com/lyc8503/onedrive-cf-index-ng/assets/36782264/57c08b68-9b42-4aef-a3d3-dd3042605b39" alt="bind" width="1024"/>

   如果你已经完成设置向导，却又被重定向到 `Step 1`，这可能是缓存或 Cloudflare KV 延迟导致的；请等待 1~2 分钟后，手动重新访问 `https://<YOUR_PROJ_NAME>-xxx.pages.dev`。
