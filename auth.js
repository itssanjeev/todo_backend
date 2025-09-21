const jwt = require('jsonwebtoken')
const JWT_SECERET = "todoseceret"

function auth(req, res, next){
    const token = req.headers.authorization;
    const response = jwt.verify(token, JWT_SECERET);

    if (response){
        req.userId = response.userId
        next()
    }
    else{
        res.status(403).json({
            message : 'Incorrect Creds'
        })
    }
}

module.exports={
    auth,JWT_SECERET
}