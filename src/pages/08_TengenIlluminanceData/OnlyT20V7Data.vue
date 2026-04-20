<template>
  <div class="content">
    <h2 id="天正电气照度计算新规范计算数据">天正电气照度计算新规范计算数据</h2>
    <p>以 T20 V7.0 版本处理并在CAD2016及CAD2020测试正常.</p>
    <blockquote>
      <p>V3.0<strong>照度计算正常</strong>,V9及V10致命错误,由于替换文件除照度数据外还有其他数据,<strong>不建议在除V7.0以外版本使用,如想测试请务必备份原文件</strong></p>
    </blockquote>
    <p><img src="./img/image-20250124211646276.png" referrerpolicy="no-referrer" alt="image-20250124211646276"></p>
    <h3 id="使用方式">使用方式</h3>
    <p><a href="/downloads/TelecT20illcalv0.1(仅T20V7).zip">本地下载连接</a></p>
    <p>蓝奏云: <a href="https://wwne.lanzoub.com/b00crwvteh" target="_blank" class="url">https://wwne.lanzoub.com/b00crwvteh</a>  密码: e2jy</p>
    <p>将替换文件夹下的<code>datastore.dbf</code>复制到<code>C:\Tangent\TElecT20V7\sys</code>并覆盖原文件(覆盖前请备份原文件.)</p>
    <h3 id="恢复方式">恢复方式</h3>
    <p>如出现任何问题,均可通过备份文件(仅用于T20 V7.0)恢复,或也可使用自行备份的文件恢复.</p>
    <h3 id="修改后的效果与对比">修改后的效果与对比</h3>
    <p><img src="./img/image-20250124211944523.png" referrerpolicy="no-referrer" alt="image-20250124211944523"></p>
    <p>数据来源处未找到修改方式,怀疑是写死在程序内.</p>
    <p>直接在建筑类型中选择对应的规范下的场所即可,规范排序为 GB55015-2021 GB50034-2024 GB50034-2013.</p>
    <h3 id="可定制内容">可定制内容</h3>
    <p><router-link to="/tzzs">返回照度数据主页</router-link></p>
  </div>
</template>

<script setup>
// 仅T20v7数据文件页面逻辑
</script>

<style scoped>
.content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: "Open Sans", "Clear Sans", "Helvetica Neue", Helvetica, Arial, 'Segoe UI Emoji', sans-serif;
  color: #333;
  line-height: 1.6;
}

h2 {
  font-size: 1.75em;
  line-height: 1.225;
  border-bottom: 1px solid #eee;
  margin-top: 20px;
  margin-bottom: 15px;
}

h3 {
  font-size: 1.5em;
  line-height: 1.43;
  margin-top: 20px;
  margin-bottom: 10px;
}

p {
  margin: 10px 0;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 15px 0;
}

blockquote {
  border-left: 4px solid #dfe2e5;
  padding: 0 15px;
  color: #777777;
  margin: 15px 0;
}

code {
  background-color: #f3f4f4;
  padding: 0 4px;
  border-radius: 3px;
  font-family: "Lucida Console", Consolas, "Courier", monospace;
  font-size: 0.9em;
}

a {
  color: #4183C4;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

.url {
  word-break: break-all;
}

strong {
  font-weight: bold;
}
</style>