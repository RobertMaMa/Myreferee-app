module.exports={
    mongoURI:process.env.MONGO_URL || "mongodb://localhost:27017/refmes_db",
    jwtSecret:process.env.JWT_SECRET || "myrefereesys_jwt"
}