const express = require('express');
const cors = require('cors');
const { Sequelize } = require('sequelize');
const app = express();
const port = 3000;

// 跨域、解析JSON
app.use(cors());
app.use(express.json());

// 1. 连接MySQL数据库
const sequelize = new Sequelize('dance_room_db', 'root', '你的MySQL密码', {
  host: 'localhost',
  dialect: 'mysql',
  port: 3306
});

// 测试数据库连接
sequelize.authenticate().then(()=>{
  console.log('数据库连接成功');
}).catch(err=>{
  console.log('数据库连接失败：',err);
});

// 2. 定义数据模型
// 管理员模型
const Admin = sequelize.define('admin',{
  username: {type:Sequelize.STRING,allowNull:false},
  password: {type:Sequelize.STRING,allowNull:false},
  role: {type:Sequelize.TINYINT,allowNull:false}
},{timestamps:false});

// 会员模型
const Member = sequelize.define('member',{
  name: {type:Sequelize.STRING,allowNull:false},
  phone: {type:Sequelize.STRING,allowNull:false,unique:true},
  age: Sequelize.INTEGER,
  gender: Sequelize.ENUM('男','女'),
  balance: {type:Sequelize.DECIMAL(10,2),defaultValue:0}
},{timestamps:false});

// 3. 接口：管理员登录
app.post('/api/admin/login',async (req,res)=>{
  const {username,password} = req.body;
  const admin = await Admin.findOne({where:{username,password}});
  if(admin){
    res.json({code:200,msg:'登录成功',data:admin});
  }else{
    res.json({code:400,msg:'账号或密码错误'});
  }
});

// 4. 接口：分页查询会员
app.get('/api/member',async (req,res)=>{
  const {page=1,size=10,name=''} = req.query;
  const offset = (page-1)*size;
  const where = {};
  if(name) where.name = name;

  const {count,rows} = await Member.findAndCountAll({
    where,limit:parseInt(size),offset
  });
  res.json({code:200,total:count,data:rows});
});

// 5. 接口：新增会员
app.post('/api/member',async (req,res)=>{
  try{
    const member = await Member.create(req.body);
    res.json({code:200,msg:'新增成功',data:member});
  }catch(err){
    res.json({code:500,msg:'新增失败，手机号重复'});
  }
});

// 6. 接口：修改会员
app.put('/api/member/:id',async (req,res)=>{
  const id = req.params.id;
  const member = await Member.findByPk(id);
  if(!member) return res.json({code:404,msg:'会员不存在'});
  await member.update(req.body);
  res.json({code:200,msg:'修改成功'});
});

// 7. 接口：删除会员
app.delete('/api/member/:id',async (req,res)=>{
  const id = req.params.id;
  const delNum = await Member.destroy({where:{id}});
  if(delNum>0){
    res.json({code:200,msg:'删除成功'});
  }else{
    res.json({code:404,msg:'会员不存在'});
  }
});

// 启动服务
app.listen(port,()=>{
  console.log(`后端服务运行在 http://localhost:${port}`);
});