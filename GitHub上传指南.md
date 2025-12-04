# GitHub 上传指南

## ⚠️ 重要提示

在上传之前，请确保：
1. ✅ `config.env` 文件不会被上传（包含敏感信息）
2. ✅ `.gitignore` 已正确配置
3. ✅ 所有代码更改已保存

## 📋 上传步骤

### 方法一：如果已有 GitHub 仓库

1. **检查远程仓库**
   ```bash
   git remote -v
   ```

2. **添加所有更改**
   ```bash
   git add .
   ```

3. **提交更改**
   ```bash
   git commit -m "个性化定制：将项目改为 MyRefereeSys"
   ```

4. **推送到 GitHub**
   ```bash
   git push origin main
   ```

### 方法二：创建新的 GitHub 仓库

1. **在 GitHub 上创建新仓库**
   - 访问：https://github.com/new
   - 输入仓库名称（例如：`MyRefereeSys`）
   - 选择 Public 或 Private
   - **不要**勾选 "Initialize this repository with a README"
   - 点击 "Create repository"

2. **添加远程仓库**
   ```bash
   git remote add origin https://github.com/您的用户名/仓库名.git
   ```

3. **添加所有更改**
   ```bash
   git add .
   ```

4. **提交更改**
   ```bash
   git commit -m "初始提交：MyRefereeSys 项目"
   ```

5. **推送到 GitHub**
   ```bash
   git push -u origin main
   ```

## 🔒 安全检查清单

上传前请确认：

- [ ] `config.env` 在 `.gitignore` 中
- [ ] 没有硬编码的密码
- [ ] 没有数据库连接字符串（除了示例文件）
- [ ] 没有邮箱密码
- [ ] `config.env.example` 已包含（作为模板）

## 📝 提交信息建议

- "个性化定制：将项目改为 MyRefereeSys"
- "更新项目名称和品牌信息"
- "添加配置文件模板和文档"
- "修复安全配置：移除硬编码密码"

## ❓ 遇到问题？

### 问题1：config.env 被跟踪了
```bash
# 从 Git 中移除但保留本地文件
git rm --cached config.env
git commit -m "移除敏感配置文件"
```

### 问题2：需要更新远程仓库地址
```bash
# 查看当前远程仓库
git remote -v

# 更新远程仓库地址
git remote set-url origin https://github.com/您的用户名/新仓库名.git
```

### 问题3：推送被拒绝
```bash
# 先拉取远程更改
git pull origin main --rebase

# 然后再推送
git push origin main
```

