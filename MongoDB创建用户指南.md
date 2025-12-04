# MongoDB 创建用户指南

## 📝 步骤说明

### 第一步：连接到 MongoDB

打开终端，运行以下命令：

```bash
mongosh
```

如果提示找不到 `mongosh`，可以尝试：
```bash
mongo
```

### 第二步：切换到 admin 数据库

在 MongoDB shell 中，输入：

```javascript
use admin
```

### 第三步：创建管理员用户（可选，但推荐）

创建一个可以管理所有数据库的用户：

```javascript
db.createUser({
  user: "admin",
  pwd: "your_admin_password",  // 请替换为您想要的密码
  roles: [ { role: "userAdminAnyDatabase", db: "admin" }, "readWriteAnyDatabase" ]
})
```

**重要**：请将 `your_admin_password` 替换为您自己的密码！

### 第四步：创建项目数据库

```javascript
use refmes_db
```

### 第五步：为项目数据库创建用户

```javascript
db.createUser({
  user: "refmes_user",
  pwd: "your_password_here",  // 请替换为您想要的密码
  roles: [ { role: "readWrite", db: "refmes_db" } ]
})
```

**重要**：请将 `your_password_here` 替换为您自己的密码！

### 第六步：验证用户创建成功

```javascript
db.getUsers()
```

您应该能看到刚才创建的用户。

### 第七步：退出 MongoDB

```javascript
exit
```

---

## 🔧 启用认证（重要）

创建用户后，需要启用 MongoDB 的认证功能。

### 方法一：如果使用 Homebrew 安装

1. **停止 MongoDB 服务**
   ```bash
   brew services stop mongodb-community
   ```

2. **编辑 MongoDB 配置文件**
   ```bash
   nano /usr/local/etc/mongod.conf
   ```
   
   或者如果文件不存在，创建它：
   ```bash
   sudo mkdir -p /usr/local/etc
   sudo nano /usr/local/etc/mongod.conf
   ```

3. **添加以下内容到配置文件**
   ```yaml
   storage:
     dbPath: /usr/local/var/mongodb
   systemLog:
     destination: file
     path: /usr/local/var/log/mongodb/mongo.log
     logAppend: true
   net:
     port: 27017
     bindIp: 127.0.0.1
   security:
     authorization: enabled
   ```

4. **保存文件**（按 Ctrl+X，然后 Y，然后 Enter）

5. **重新启动 MongoDB**
   ```bash
   brew services start mongodb-community
   ```

### 方法二：手动启动（如果使用手动安装）

1. **停止当前的 MongoDB 进程**

2. **使用认证模式启动**
   ```bash
   mongod --dbpath /usr/local/var/mongodb --logpath /usr/local/var/log/mongodb/mongo.log --auth --fork
   ```

---

## ✅ 测试连接

启用认证后，测试连接：

```bash
mongosh -u refmes_user -p your_password_here --authenticationDatabase refmes_db
```

或者：

```bash
mongosh "mongodb://refmes_user:your_password_here@localhost:27017/refmes_db?authSource=refmes_db"
```

如果成功连接，说明配置正确！

---

## 📋 连接字符串格式

创建用户后，您的连接字符串格式为：

```
mongodb://refmes_user:您的密码@localhost:27017/refmes_db?authSource=refmes_db
```

或者使用管理员用户：

```
mongodb://admin:您的管理员密码@localhost:27017/refmes_db?authSource=admin
```

---

## ⚠️ 注意事项

1. **记住您的密码**：如果忘记密码，需要重新创建用户
2. **安全性**：不要使用过于简单的密码
3. **备份**：建议记录密码在安全的地方
4. **测试**：创建用户后务必测试连接

---

## 🆘 遇到问题？

### 问题1：无法连接到 MongoDB
- 检查 MongoDB 是否运行：`brew services list` 或 `ps aux | grep mongod`
- 确保 MongoDB 服务已启动

### 问题2：创建用户失败
- 确保您在正确的数据库中（`use refmes_db`）
- 检查用户是否已存在：`db.getUsers()`

### 问题3：启用认证后无法连接
- 检查配置文件路径是否正确
- 确保配置文件格式正确（YAML 格式）
- 查看日志：`tail -f /usr/local/var/log/mongodb/mongo.log`

---

## 📝 下一步

创建用户并启用认证后，请告诉我：
1. ✅ 您创建的用户名（refmes_user 或 admin）
2. ✅ 您设置的密码
3. ✅ 连接字符串是否测试成功

然后我会帮您更新 `config.env` 文件！

