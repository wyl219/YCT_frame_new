<template>
  <nav class="navbar">
    <div class="site-name">
      <h1>暖通工具站</h1>
    </div>
    <ul class="nav-list">
      <li class="nav-item">
        <router-link to="/ycttk" class="nav-link">易出图图框设置</router-link>
      </li>
      <li class="nav-item">
        <router-link to="/lljs" class="nav-link">冷量计算</router-link>
      </li>
      <li class="nav-item">
          <router-link to="/fsgljs" class="nav-link">风扇轴功率计算</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/cfpfjs" class="nav-link">厨房排风计算</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/zrpy" class="nav-link">自然排烟信息生成</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/jsdxz" class="nav-link">校审单下载</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/crqm" class="nav-link">插入签名使用说明</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/tzzs" class="nav-link">天正照度数据</router-link>
        </li>
    </ul>
  </nav>
</template>

<script setup>
// 导航栏逻辑
</script>

<style scoped>
.navbar {
  background-color: #333;
  padding: 10px 20px;
  display: flex;
  align-items: center;
}

.site-name {
  margin-right: 40px;
}

.site-name h1 {
  color: white;
  margin: 0;
  font-size: 20px;
}

.nav-list {
  list-style: none;
  display: flex;
  justify-content: center;
  margin: 0;
  padding: 0;
}

.nav-item {
  margin: 0 15px;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  display: block;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.nav-link:hover {
  background-color: #555;
}

.nav-link.router-link-active {
  background-color: #04AA6D;
}
</style>