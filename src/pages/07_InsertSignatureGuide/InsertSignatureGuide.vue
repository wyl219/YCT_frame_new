<template>
  <div class="signature-guide-container">
    <h1>插入签名 8.2 使用说明</h1>
    <p>本插件用于快速插入cad电子签名,并可以快速且干净的删除本插件插入的签名.</p>

    <h2>使用前的配置</h2>
    <p>将压缩包解压到任意位置,并复制<code>cad签名</code>的路径,将其加入到cad的<code>支持文件搜索路径</code>,详见下图</p>
    <img src="./img/1.使用前的配置.gif" alt="1.使用前的配置">

    <h2>批量插入签名</h2>
    <p><strong>本功能是根据本院横版图签开发.</strong></p>
    <p>加载插件,进入<code>块在位编辑</code>或<code>块编辑器</code>.输入命令<code>crqm</code>后,选择所有待插入的文字签名.空格后插件将自动插入,之后保存块即可.</p>
    <p>这种情况下<strong>不需要考虑比例</strong>的问题,程序会根据图签中空格的尺寸自动确认比例.</p>
    <img src="./img/2.批量插入签名.gif" alt="2.批量插入签名">

    <h2>插入单个签名</h2>
    <p>本功能用于除本院正式横版图签外其他场合,比如变更单等.</p>
    <p>加载插件后,输入<code>crqm</code>,并在选择签名时直接空格,输入<strong>签名的缩写</strong>.输入比例(默认为1:100)后,点击插入点即可.</p>
    <img src="./img/3.插入单个签名.gif" alt="3.插入单个签名">

    <h2>删除签名</h2>
    <p>本功能仅用于删除本插件插入的签名.会一同删除<code>_电子签名</code>图层及其上所有内容.</p>
    <p>加载插件后,输入<code>scqm</code>即可.</p>
    <img src="./img/4.删除签名.gif" alt="4.删除签名">

    <h2>本插件scqm与普通删除签名的区别</h2>
    <p>直接删除签名块后,如果不清理或没有删除所有签名块,签名块还在图纸内保存,容易导致签名泄漏.</p>
    <img src="./img/普通方式删除.gif" alt="普通方式删除">
    <p>本插件在删除后会自动清理,避免签名块的残留.</p>
    <img src="./img/本插件删除.gif" alt="本插件删除">

    <h2>常见问题</h2>
    <p><strong>Q: 插入签名后签名错误/颜色错误/位置错误/无法用插件删除.</strong></p>
    <p><strong>A:</strong> 如果当前图纸中有与签名相同名字的块,插入签名时会优先调用图内块,而不是外部块.需要清理后重新插入.</p>

    <p><strong>Q: 无法插入签名</strong></p>
    <p><strong>A:</strong> 有两种可能:</p>
    <ol>
        <li>文字签名错误或缩写输入错误,插件根据选择的文字内容寻找签名块,如果文字签名有错别字,会导致无法找到对应签名块.</li>
        <li>缺少外部签名块,需要补充.</li>
    </ol>

    <p><strong>Q: 插入单个签名时,插入的是其他人的签名.</strong></p>
    <p><strong>A:</strong> 部分签名首字母缩写重复,例如<code>马晓慧</code>与<code>马兴虎</code>缩写均为<code>mxh</code>,程序采用修改其中一个缩写的方式.已知冲突签名见下:</p>
    <blockquote>
        czq 陈宗泉 caozq 曹志谦<br>
        zlw 张留伟 zhulw 朱利雯<br>
        mxh1 马兴虎  mxh 马晓慧
    </blockquote>
  </div>
</template>

<script setup>
// 不需要额外的脚本逻辑
</script>

<style scoped>
.signature-guide-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  line-height: 1.6;
  color: #333;
}

h1 {
  color: #333;
  font-size: 28px;
  margin-bottom: 20px;
  text-align: center;
}

h2 {
  color: #444;
  font-size: 22px;
  margin-top: 40px;
  margin-bottom: 15px;
  border-bottom: 2px solid #e0e0e0;
  padding-bottom: 8px;
}

p {
  margin-bottom: 15px;
  font-size: 16px;
}

strong {
  font-weight: 600;
  color: #222;
}

code {
  background-color: #f5f5f5;
  padding: 2px 4px;
  border-radius: 3px;
  font-family: 'Courier New', Courier, monospace;
  font-size: 14px;
  color: #d63384;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 20px auto;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

ol {
  margin-left: 30px;
  margin-bottom: 20px;
}

li {
  margin-bottom: 8px;
}

blockquote {
  border-left: 4px solid #007bff;
  padding-left: 15px;
  margin: 20px 0;
  color: #555;
  font-style: italic;
  background-color: #f8f9fa;
  padding: 10px 15px;
  border-radius: 0 4px 4px 0;
}
</style>