<template>
  <div style="padding:20px">
    <h2>会员信息管理</h2>
    <!-- 搜索栏 -->
    <el-row :gutter="20" style="margin:20px 0">
      <el-col :span="6">
        <el-input v-model="searchName" placeholder="输入姓名搜索"></el-input>
      </el-col>
      <el-col :span="4">
        <el-button type="primary" @click="loadData">搜索</el-button>
      </el-col>
      <el-col :span="4">
        <el-button type="success" @click="openDialog">新增会员</el-button>
      </el-col>
    </el-row>

    <!-- 会员表格 -->
    <el-table :data="tableData" border style="width:100%">
      <el-table-column prop="id" label="会员编号"></el-table-column>
      <el-table-column prop="name" label="姓名"></el-table-column>
      <el-table-column prop="phone" label="手机号"></el-table-column>
      <el-table-column prop="gender" label="性别"></el-table-column>
      <el-table-column prop="balance" label="余额"></el-table-column>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button size="small" @click="editRow(scope.row)">编辑</el-button>
          <el-button size="small" type="danger" @click="delRow(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      v-model:current-page="page"
      v-model:page-size="size"
      :total="total"
      @current-change="loadData"
      style="margin-top:20px;text-align:right"
    ></el-pagination>

    <!-- 新增/编辑弹窗 -->
    <el-dialog v-model="dialogVisible" title="会员信息">
      <el-form :model="form">
        <el-form-item label="姓名">
          <el-input v-model="form.name"></el-input>
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="form.phone"></el-input>
        </el-form-item>
        <el-form-item label="性别">
          <el-select v-model="form.gender">
            <el-option label="男" value="男"></el-option>
            <el-option label="女" value="女"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible=false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
const tableData = ref([])
const total = ref(0)
const page = ref(1)
const size = ref(10)
const searchName = ref('')
const dialogVisible = ref(false)
const form = ref({name:'',phone:'',gender:'',id:''})

// 加载会员数据
const loadData = async ()=>{
  let res = await axios.get(`/member?page=${page.value}&size=${size.value}&name=${searchName.value}`)
  tableData.value = res.data.data
  total.value = res.data.total
}

// 打开新增弹窗
const openDialog = ()=>{
  form.value = {name:'',phone:'',gender:'',id:''}
  dialogVisible.value = true
}

// 提交表单（新增/编辑）
const submitForm = async ()=>{
  if(form.value.id){
    // 编辑
    await axios.put(`/member/${form.value.id}`,form.value)
    ElMessage.success('修改成功')
  }else{
    // 新增
    await axios.post('/member',form.value)
    ElMessage.success('新增成功')
  }
  dialogVisible.value = false
  loadData()
}

// 编辑行数据
const editRow = (row)=>{
  form.value = {...row}
  dialogVisible.value = true
}

// 删除数据
const delRow = async (id)=>{
  await ElMessageBox.confirm('确定删除该会员？')
  await axios.delete(`/member/${id}`)
  ElMessage.success('删除成功')
  loadData()
}

onMounted(()=>{
  loadData()
})
</script>