// MongoDB 创建用户脚本
// 使用方法: mongosh < create_mongodb_user.js

// 切换到项目数据库（如果不存在会自动创建）
db = db.getSiblingDB('refmes_db');

// 创建用户
try {
  db.createUser({
    user: "refmes_user",
    pwd: "1558126416@",
    roles: [ { role: "readWrite", db: "refmes_db" } ]
  });
  print("✅ 用户创建成功！");
  print("用户名: refmes_user");
  print("数据库: refmes_db");
} catch (error) {
  if (error.code === 51003) {
    print("⚠️  用户已存在，跳过创建");
  } else {
    print("❌ 创建用户时出错: " + error);
  }
}

// 验证用户
print("\n📋 当前数据库用户列表:");
db.getUsers().forEach(function(user) {
  print("  - 用户名: " + user.user);
  print("    角色: " + JSON.stringify(user.roles));
});

print("\n✅ 完成！");
print("连接字符串: mongodb://refmes_user:1558126416@@localhost:27017/refmes_db?authSource=refmes_db");
print("注意：密码中的 @ 符号在连接字符串中需要编码为 %40");

