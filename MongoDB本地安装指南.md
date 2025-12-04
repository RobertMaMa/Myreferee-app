# MongoDB 本地安装指南（macOS）

## 📦 第一步：安装 MongoDB

### 方法一：使用 Homebrew（推荐，最简单）

1. **检查是否已安装 Homebrew**
   ```bash
   brew --version
   ```
   - 如果显示版本号，说明已安装，跳到第3步
   - 如果显示"command not found"，需要先安装 Homebrew

2. **安装 Homebrew**（如果没有）
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
   - 按照提示输入密码，等待安装完成

3. **安装 MongoDB**
   ```bash
   brew tap mongodb/brew
   brew install mongodb-community
   ```

4. **启动 MongoDB 服务**
   ```bash
   brew services start mongodb-community
   ```

5. **验证安装**
   ```bash
   mongod --version
   ```
   - 如果显示版本号，说明安装成功！

### 方法二：手动下载安装（如果 Homebrew 不可用）

1. **下载 MongoDB**
   - 访问：https://www.mongodb.com/try/download/community
   - 选择：
     - Version: 最新稳定版
     - Platform: macOS
     - Package: tgz
   - 点击 "Download"

2. **解压并安装**
   ```bash
   # 解压下载的文件（假设下载到 Downloads 文件夹）
   cd ~/Downloads
   tar -zxvf mongodb-macos-x86_64-*.tgz
   
   # 移动到系统目录
   sudo mv mongodb-macos-x86_64-* /usr/local/mongodb
   
   # 创建数据目录
   sudo mkdir -p /usr/local/var/mongodb
   sudo mkdir -p /usr/local/var/log/mongodb
   
   # 设置权限
   sudo chown $(whoami) /usr/local/var/mongodb
   sudo chown $(whoami) /usr/local/var/log/mongodb
   ```

3. **配置环境变量**
   ```bash
   # 编辑 ~/.zshrc 文件
   nano ~/.zshrc
   
   # 添加以下内容：
   export PATH=/usr/local/mongodb/bin:$PATH
   
   # 保存并退出（按 Ctrl+X，然后 Y，然后 Enter）
   # 重新加载配置
   source ~/.zshrc
   ```

4. **启动 MongoDB**
   ```bash
   mongod --dbpath /usr/local/var/mongodb --logpath /usr/local/var/log/mongodb/mongo.log --fork
   ```

---

## 🔧 第二步：配置 MongoDB

### 创建数据库和用户（可选，但推荐）

1. **连接到 MongoDB**
   ```bash
   mongosh
   ```

2. **创建数据库**
   ```javascript
   use refmes_db
   ```

3. **创建管理员用户**（可选）
   ```javascript
   db.createUser({
     user: "admin",
     pwd: "your_password_here",  // 请替换为您自己的密码
     roles: [ { role: "readWrite", db: "refmes_db" } ]
   })
   ```

4. **退出**
   ```javascript
   exit
   ```

---

## 🔗 第三步：获取连接字符串

### 如果创建了用户（有密码）：
```
mongodb://admin:your_password_here@localhost:27017/refmes_db?authSource=refmes_db
```

### 如果没有创建用户（无密码，仅本地开发）：
```
mongodb://localhost:27017/refmes_db
```

**请将 `your_password_here` 替换为您实际设置的密码！**

---

## ✅ 第四步：验证连接

### 测试 MongoDB 是否运行

```bash
# 检查服务状态
brew services list

# 或者手动检查
ps aux | grep mongod
```

### 测试连接

```bash
mongosh
# 或
mongosh "mongodb://localhost:27017/refmes_db"
```

如果成功连接，您会看到 MongoDB 的提示符。

---

## 🚀 未来迁移到云服务器

### 当您准备商用并迁移到云服务器时：

#### 选项1：使用 MongoDB Atlas（推荐）
- 免费套餐：512MB 存储
- 自动备份和监控
- 全球多区域部署
- 连接字符串格式：`mongodb+srv://用户名:密码@cluster.xxxxx.mongodb.net/数据库名`

#### 选项2：在云服务器上安装 MongoDB
- 阿里云/腾讯云/华为云都支持
- 需要配置安全组开放 27017 端口
- 建议使用内网访问，更安全

#### 选项3：使用云数据库服务
- 阿里云：MongoDB 云数据库
- 腾讯云：TencentDB for MongoDB
- 华为云：文档数据库服务 DDS

**迁移时只需要修改连接字符串，代码无需改动！**

---

## 🛠️ 常用命令

```bash
# 启动 MongoDB
brew services start mongodb-community

# 停止 MongoDB
brew services stop mongodb-community

# 重启 MongoDB
brew services restart mongodb-community

# 查看 MongoDB 状态
brew services list

# 查看日志
tail -f /usr/local/var/log/mongodb/mongo.log
```

---

## ❓ 遇到问题？

### 问题1：端口被占用
```bash
# 查找占用 27017 端口的进程
lsof -i :27017

# 结束进程
kill -9 <进程ID>
```

### 问题2：权限错误
```bash
# 确保数据目录有正确权限
sudo chown -R $(whoami) /usr/local/var/mongodb
sudo chown -R $(whoami) /usr/local/var/log/mongodb
```

### 问题3：无法连接
- 检查 MongoDB 是否运行：`brew services list`
- 检查防火墙设置
- 查看日志：`tail -f /usr/local/var/log/mongodb/mongo.log`

---

## 📝 下一步

安装完成后，请告诉我：
1. ✅ MongoDB 是否安装成功
2. ✅ 您使用的连接字符串
3. ✅ 项目名称和管理员密码（如果还没告诉我）

然后我会帮您配置项目！

