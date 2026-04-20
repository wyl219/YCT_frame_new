<template>
  <div class="content">
    <h2 id="天正电气照度计算新规范计算数据自定义工具使用说明">天正电气照度计算新规范计算数据自定义工具使用说明</h2>
    <h3 id="工具界面">工具界面</h3>
    <p><img src="./img/image-20250126204139005.png" referrerpolicy="no-referrer" alt="image-20250126204139005"></p>
    <h3 id="软件介绍">软件介绍</h3>
    <p><a href="/downloads/TelecT20illcalv1.1.zip">本地下载连接</a></p>
    <p>蓝奏云: <a href="https://wwne.lanzoub.com/b00crwvteh" target="_blank" class="url">https://wwne.lanzoub.com/b00crwvteh</a>  密码: e2jy</p>
    <p>如果使用的是天正T20V7,没有自定义需求,且不会使用本工具,可<router-link to="/tzzs/onlyv7">看这里</router-link></p>
    <p>本工具用于把新规范的照度要求,将其合并入天正老版本的照度计算工具中,并可自定义场所顺序及场所名显示效果.</p>
    <p>使用后的显示效果:</p>
    <p><img src="./img/image-20250126204716294.png" referrerpolicy="no-referrer" alt="image-20250126204716294"></p>
    <ol>
      <li>
        <p>为老版本加入新规范的数据,在不升级天正及CAD的前提下使用新规范数据.</p>
      </li>
      <li>
        <p>测试支持天正电气T20V3,T20V7,T20V9,T20V10,T30V1互联版,理论上支持中间其他版本,但未测试,部分使用问题详见<strong>常见问题</strong>部分.</p>
      </li>
      <li>
        <p>可以根据自己工作需要<strong>调整场所顺序</strong>,对于部分版本(T20V3及T20V9及以上),还可以将场所放在不同的<strong>数据来源</strong>中.(例如把常用场所放在一个数据来源方便使用,其他场所放在另一个数据来源中以备不时之需.)也可删除部分场所,使之不显示.</p>
      </li>
      <li>
        <p>可以根据自己的习惯,在不同规范的场所名前增加前缀,方便区分.</p>
      </li>
      <li>
        <p>可以根据自己的习惯修改规范名和场所名的顺序,并在规范名和场所名中间增加空格,使其对齐.</p>
      </li>
      <li>
        <p>可以根据自己的习惯修改各规范名和场所名的显示效果.(例如<code>办公建筑和其他类型建筑中具有办公用途场所</code>太长了?可以改成<code>办公建筑和办公场所</code>,天正数据中<code>居住建筑公共动车库</code>少了个<code>机</code>字?那就加回去.不想显示这么长的规范编号?可以按规范设定代替.)</p>
        <p><img src="./img/image-20250126205935582.png" referrerpolicy="no-referrer" alt="image-20250126205935582"></p>
      </li>
      <li>
        <p>导出设置,方便将自己的设置分享给其他不同天正版本的朋友或同事.</p>
      </li>
    </ol>
    <h3 id="简单使用流程">简单使用流程</h3>
    <ol>
      <li>
        <p>运行程序,并选择天正电气路径(也可复制到天正电气目录下,运行后会自动定位路径).如果选择错误,可以点击浏览或直接复制路径.</p>
      </li>
      <li>
        <p>根据选择的天正版本会自行判断可用的数据来源(即天正照度计算里看到的数据来源菜单的数量),<strong>如果软件判断错误,需要手动修改.</strong>(例如T20V3就需要手动选中2004)</p>
      </li>
      <li>
        <p>根据自己的需要将左侧列表中的场所添加到右侧(左侧列表中显示的场所不会被添加到软件中),点击应用即可.</p>
      </li>
      <li>
        <p>更多设置内容详见<strong>功能介绍</strong></p>
      </li>
    </ol>
    <h3 id="功能介绍">功能介绍</h3>
    <p><img src="./img/image-20250126211141834.png" referrerpolicy="no-referrer" alt="image-20250126211141834"></p>
    <ol>
      <li>
        <p>数据来源标签页,对应着软件中照度要求值里数据来源的菜单栏,该处复选框选中时才能修改下面的内容,也才会写入软件.</p>
        <blockquote>
          <p>如果天正中有某个选项,但是这里没选中,会导致选择数据来源时致命错误.</p>
          <p>如果天正中没有某个选项,这里选中了,不会导致错误,但是会导致场所不显示.</p>
          <p>对于T20V3,GB50034-2004实际显示的是照明设计手册第二版.</p>
        </blockquote>
      </li>
      <li>
        <p>规范标签页,用来切换左侧列表框里显示的场所来源的规范.</p>
      </li>
      <li>
        <p>移动按钮,其中<code>&lt;</code>用于将右侧的场所移动回左侧(会放在对应规范中),或者也可以说是从右侧删除场所,<code>&lt;&lt;</code>是删除右侧所有场所.<code>&gt;</code>与<code>&gt;&gt;</code>类似是向右侧添加场所.<strong>也可直接双击列表框内的数据操作</strong></p>
      </li>
      <li>
        <p>场所改名,需要选中右侧的场所,从右侧删除后,不会忘记改名设定.注意,这里的改名是针对<strong>某个规范</strong>下的<strong>某个场所</strong>,且在左侧不会显示.例如<code>教育建筑</code>同时出现在GB50034-2024及GB55015-2021、GB50034-2013,修改其中一个不会影响其他两个.</p>
      </li>
      <li>
        <p>规范编号改名,改的是当前左侧标签页选择的规范,并且也只会影响右侧的显示.</p>
      </li>
      <li>
        <p>前缀设置,前缀不能是空格等空白符(会被软件忽略),同时并不是所有符号都能显示(必须是GBK编码支持的符号).</p>
      </li>
      <li>
        <p>打开一个文件,显示所有的可用前缀,可以从中复制喜欢的在<code>6</code>中设置</p>
      </li>
      <li>
        <p>显示一个关于窗口,里面有一些帮助信息.</p>
      </li>
      <li>
        <p>不重复复选框,选择后在后面的<code>数据来源标签页</code>中不会显示前面已经选择的场所.例如在<strong>数据来源</strong>GB50034-2013中选中了GB50034-2024的住宅建筑,那么在<strong>数据来源</strong>GB50034-2004中将不显示改场所,在<code>选中不重复复选框</code>的同时,也会删除后面的重复场所,且<strong>无法恢复</strong></p>
      </li>
      <li>
        <p>编号在前复选框,选中后会将规范编号放在场所名前面.</p>
      </li>
      <li>
        <p>导入导出,导出时会导出所有设置,包括但不限制于:前缀设置、不重复设置、编号在前设置、规范编号及场所改名设置,右列表框的选项.</p>
      </li>
      <li>
        <p>还原之前备份的数据.注意如果在应用一次之后,下次应用会问是否覆盖之前的备份,如果选择覆盖备份,将用<strong>当前数据替换软件原始数据.</strong></p>
      </li>
      <li>
        <p>将数据应用到指定的路径下,应用前会自动备份设置,如果已经有了备份会询问是否覆盖</p>
      </li>
    </ol>
    <h3 id="常见已知问题">常见/已知问题</h3>
    <ol>
      <li>
        <p>在GB/T50034-2024内,出现了部分场所<strong>没有功率限值</strong>的情况,导致在计算的时候会提示未输入功率密度规范值的错误.在T30V1中也会提示,<strong>并非是本工具的问题.</strong>不清楚应该怎么处理,可以考虑给定一个统一的限值.</p>
        <p><img src="./img/image-20250126215035464.png" alt="image-20250126215035464" style="zoom: 80%;" /></p>
      </li>
      <li>
        <p>在GB55015-2021中,仅存在<strong>功率密度现行值</strong>,不存在<strong>功率密度目标值</strong>,因此,如果在GB55015-2021模块下显示GB/T50034-2024的场所,会丢失功率密度目标值的显示.<strong>非本工具问题</strong></p>
      </li>
      <li>
        <p>在T20V3中,GB/T50034-2004实际显示的是照明设计手册(第二版),且与GB55015-2021类似,不存在<strong>功率密度目标值</strong>.<strong>非本工具问题</strong></p>
      </li>
      <li>
        <p>软件计算中的<code>数据来源</code>是写死在程序里的,不管是数量还是显示内容,都无法修改.</p>
      </li>
      <li>
        <p>在T20V3中,不会自动勾选<code>GB50034-2004</code>数据来源.</p>
        <blockquote>
          <p>由于某些原因,我无法测试其他版本,因此不能做特殊处理,计划增加占位数据,避免致命错误</p>
        </blockquote>
      </li>
      <li>
        <p>鼠标不动的情况下,连续双击列表框内的数据,可能会不生效.</p>
      </li>
    </ol>
    <h3 id="更新日志">更新日志</h3>
    <h4 id="v11">V1.1:</h4>
    <p>测试了T20V3,T20V7,T20V9,T20V10,T30V1互联版,可以正常查看.</p>
    <p>修复内容:</p>
    <ol>
      <li>
        <p>不重复设置导入时不生效的问题.</p>
      </li>
    </ol>
    <h4 id="v10">V1.0:</h4>
    <p>完成初始功能,未测试</p>
    <h3 id="更新计划">更新计划</h3>
    <ol>
      <li>
        <p>备份时将生成两个备份文件,分别是<code>原始数据</code>与<code>当前数据</code>,且之后备份不会覆盖<code>原始数据</code>,还原时可选择还原哪个备份.</p>
      </li>
      <li>
        <p>为没有数据的<strong>数据来源</strong>增加一个占位,避免致命错误.</p>
      </li>
    </ol>
  </div>
</template>

<script setup>
// 天正照度数据页面逻辑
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

h4 {
  font-size: 1.25em;
  margin-top: 15px;
  margin-bottom: 8px;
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

ol, ul {
  padding-left: 25px;
  margin: 10px 0;
}

li {
  margin: 5px 0;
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