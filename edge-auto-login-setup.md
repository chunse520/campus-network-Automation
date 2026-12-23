# Edge 校园网自动登录并关闭专用标签

这个方案使用校园网登录页自带的“记住密码”，登录操作由浏览器页面本身完成；不使用 PowerShell 保存校园网密码，也不自行模拟认证协议。

## 1. 安装专用 Edge 扩展

打开 Edge 的 `edge://extensions`，启用“开发人员模式”，选择“加载解压缩的扩展”，选中本说明同目录下的 `edge-campus-autologin` 文件夹。这个扩展只处理校园网页面；成功页还必须实际出现“注销”按钮才会关闭专用标签。

## 2. 在登录页记住账号

先手动打开校园网登录页，在账号和密码已填好的情况下勾选“记住密码”，手动点击“登录”，确认成功页正常显示。

## 3. Windows 登录时等待校园网再打开专用标签

不要把 Edge 快捷方式或 `.cmd` 文件放进启动文件夹。将本说明旁边的 `start-campus-when-online.ps1` 留在固定位置。按 Win+R 输入 `taskschd.msc` 打开任务计划程序，创建任务：常规选择“仅当用户登录时运行”，触发器选择“登录时”，操作选择“启动程序”，程序填 `powershell.exe`，参数填 `-NoProfile -NonInteractive -ExecutionPolicy Bypass -WindowStyle Hidden -File "C:\你放置项目的目录\start-campus-when-online.ps1"`，起始于填项目目录（不加引号）。配置完成后先手动运行任务测试，再注销并重新登录 Windows 验证开机触发。

登录 Windows 后，启动器只检查一次 `10.8.8.117:80`；门户可达时才启动 Edge 专用窗口。普通互联网可用但校园网门户不可达时不会打开页面，也不会后台重试。Edge 扩展随后等待门户填入记住的账号密码并点击登录；成功页出现“注销”按钮后，扩展才关闭该专用标签。失败或检查不通过时页面保持打开，不会关闭其他标签。

若脚本提示找不到 Edge，请确认 Edge 安装在默认路径。脚本会检查 `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`、`C:\Program Files\Microsoft\Edge\Application\msedge.exe` 和当前用户的 LocalAppData 安装位置。

## 注意

必须是 Windows 用户登录桌面后启动；它不是 Windows 登录密码框出现前运行的系统服务。启动时若校园网不可达，脚本会退出且不打开浏览器；之后联网不会自动重试，可手动运行任务或打开登录页。若开机时网络尚未就绪，可给“登录时”触发器设置一次性延迟。禁用或删除该任务即可停止开机运行。
