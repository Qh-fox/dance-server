<template>
  <div class="home">
    <!-- 顶部标题栏 -->
    <div class="header">
      <h1>💃 舞蹈房管理系统</h1>
      <p>管理员操作后台 · 今日运营总览</p>
    </div>

    <!-- 数据统计卡片区域 -->
    <div class="card-wrap">
      <div class="card">
        <div class="card-icon">👥</div>
        <div class="card-text">
          <h3>在册学员</h3>
          <p class="num">128</p>
        </div>
      </div>
      <div class="card">
        <div class="card-icon">🎬</div>
        <div class="card-text">
          <h3>在售课程</h3>
          <p class="num">16</p>
        </div>
      </div>
      <div class="card">
        <div class="card-icon">📅</div>
        <div class="card-text">
          <h3>今日排课</h3>
          <p class="num">8</p>
        </div>
      </div>
      <div class="card">
        <div class="card-icon">💰</div>
        <div class="card-text">
          <h3>本月营收</h3>
          <p class="num">¥26800</p>
        </div>
      </div>
    </div>

    <!-- 快捷功能入口 -->
    <div class="func-wrap">
      <h2>快捷操作</h2>
      <div class="func-list">
        <div class="func-item">学员管理</div>
        <div class="func-item">课程管理</div>
        <div class="func-item">课表安排</div>
        <div class="func-item">收费记录</div>
        <div class="func-item">教师管理</div>
        <div class="func-item">数据报表</div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 后续可在这里定义接口、统计数据、点击事件
// 示例：模拟后台统计数据
const statData = {
  student: 128,
  course: 16,
  todayClass: 8,
  monthIncome: 26800
}
</script>

<style scoped>
.home {
  padding: 40px;
  max-width: 1400px;
  margin: 0 auto;
  background-color: #f8f9fc;
  min-height: 100vh;
}

.header {
  margin-bottom: 40px;
  text-align: center;
}
.header h1 {
  font-size: 36px;
  color: #7c3aed;
  margin: 0 0 10px;
}
.header p {
  font-size: 16px;
  color: #666;
}

/* 统计卡片样式 */
.card-wrap {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  margin-bottom: 50px;
}
.card {
  background: #fff;
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.1);
  display: flex;
  align-items: center;
  gap: 20px;
  transition: all 0.3s ease;
}
.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 24px rgba(124, 58, 237, 0.15);
}
.card-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: #f3e8ff;
  color: #7c3aed;
  font-size: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.card-text h3 {
  margin: 0 0 6px;
  font-size: 16px;
  color: #888;
  font-weight: normal;
}
.num {
  font-size: 30px;
  font-weight: bold;
  color: #222;
  margin: 0;
}

/* 快捷功能区 */
.func-wrap h2 {
  color: #333;
  margin-bottom: 24px;
  font-size: 22px;
}
.func-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 18px;
}
.func-item {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  text-align: center;
  font-size: 17px;
  color: #7c3aed;
  border: 1px solid #e9d5ff;
  cursor: pointer;
  transition: 0.2s;
}
.func-item:hover {
  background: #7c3aed;
  color: white;
}
</style>