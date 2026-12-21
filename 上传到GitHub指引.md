# 把 AI 学习记录上传到 GitHub · 操作指引

本地仓库已经准备好了（在 `C:/Users/zengz/Desktop/workspace`），19 个文件已提交到 `main` 分支，工作区干净。
现在只差两步：在网页建一个空仓库，然后推送。全程不用输入密码（首次会弹浏览器登录 GitHub）。

---

## 第 1 步：在 GitHub 网页创建空仓库

1. 打开 https://github.com/new （需先登录 `zhuti6666`）
2. 按下面填写：
   - **Repository name**：`ai-learning-map`
   - **Description**（可选）：`AI 全栈开发工程师能力地图 · 学习过程记录`
   - **Public / Private**：选 **Public**（公开）
   - ⚠️ **不要**勾选 "Add a README file"、".gitignore"、"license"
     （必须保持空仓库，否则本地推送会冲突）
3. 点击 **Create repository**

---

## 第 2 步：推送本地内容

建好后，页面会出现一段命令提示。打开一个终端（PowerShell 或 Git Bash），进入目录并执行：

```bash
cd "C:/Users/zengz/Desktop/workspace"
git remote add origin https://github.com/zhuti6666/ai-learning-map.git
git push -u origin main
```

首次推送会弹出浏览器让你登录 GitHub 授权，按提示完成即可。
看到类似 `main -> main` 的输出就说明成功了。

---

## 完成后的日常更新流程

以后每次学了新内容，在 `C:/Users/zengz/Desktop/workspace` 目录下执行三条命令即可记录一次进度：

```bash
git add -A
git commit -m "本次更新说明"
git push
```

每条 commit 就是一次学习快照，GitHub 上会保留完整的时间线，这就是你要的「学习过程记录」。

---

## 常见问题

- **推送时报 `remote origin already exists`**：说明之前加过远程地址，先执行 `git remote remove origin` 再重新 `git remote add origin ...`。
- **推送时要求输入 username/password**：GitHub 已不支持密码登录。若走 HTTPS，需填 Personal Access Token（不是账号密码）；更简单的方式是让浏览器弹窗登录时正常授权。
- **想改仓库为私有**：在仓库页面 Settings → General → 拉到最底部 Danger Zone → Change visibility。
- **想以后都只我可见但保留记录**：创建时选 Private 即可，其余步骤完全一样。
