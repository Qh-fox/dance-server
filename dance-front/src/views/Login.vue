<template>
  <div style="width:400px;margin:100px auto;">
    <el-card shadow="hover">
      <h2 style="text-align:center">舞室管理系统登录</h2>
      <el-form ref="formRef" :model="form" label-width="80px">
        <el-form-item label="账号">
          <el-input v-model="form.username"></el-input>
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" show-password></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="login" style="width:100%">登录</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
const router = useRouter()
const form = ref({username:'admin',password:'123456'})

const login = async ()=>{
  let res = await axios.post('/admin/login',form.value)
  if(res.data.code === 200){
    ElMessage.success('登录成功')
    router.push('/member')
  }else{
    ElMessage.error(res.data.msg)
  }
}
</script>