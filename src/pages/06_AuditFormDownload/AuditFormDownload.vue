<script setup>
import { ref } from "vue";

// 导入所需依赖库
import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
import { saveAs } from "file-saver";

let localStorage_version = 1.0;

// 获取当前存储的版本
let storedVersion = parseFloat(localStorage.getItem("localStorage_version"));

if(storedVersion != null && storedVersion < localStorage_version) {
  // 清除所有本地存储的数据
  localStorage.clear();

  // 更新存储的版本
  localStorage.setItem("localStorage_version", localStorage_version);
}

let project_name = localStorage.getItem('project_name') || "";
let get_time = ref("");
let professional = localStorage.getItem('professional') || "暖通";
let designer = localStorage.getItem('designer') || "王豫林";

const other = ref(
    JSON.parse(localStorage.getItem('other'))?.map(item => ({
      stages: Array.isArray(item.stages) ? [...item.stages] : [], // 确保 stages 是数组
      name: item.name || '', // 确保 name 不是 undefined,
      seled:item.seled !== undefined ? item.seled : true
    })) ||[
    {"stages":["工种","审定"],"name":"常小涛","seled":true},
    {"stages":["审核"],"name":"马晓慧","seled":true},
  {"stages":["校对"],"name":"王俊陆","seled":true}]
);
const stage_list = [ "方案","校对","工种","审核","审定"];
const professional_list = [ "建筑","结构","暖通","电气","给排水"];
const get_now_time = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = (now.getMonth() + 1).toString().padStart(2, '0'); // 月份从0开始，+1后确保两位数
  const day = now.getDate().toString().padStart(2, '0'); // 确保日期是两位数

  get_time.value = `${year}年${month}月${day}日`;
};

get_now_time()
const saveToLocalStorage = () => {
  localStorage.setItem('localStorage_version', localStorage_version);
  localStorage.setItem('professional', professional);
  localStorage.setItem('project_name', project_name);
  localStorage.setItem('designer', designer);
  localStorage.setItem('other', JSON.stringify(other.value));
};


const add_other = () => {
  other.value.push({ stages: [], name: '',seled:true });
  saveToLocalStorage()
};

const del_other = (index) => {
  other.value.splice(index, 1);
  saveToLocalStorage()
};

const make_sel=(seled_list,all_list)=>{
  const seled="☑"
  const noseled="□"
  let r=""
  for (let item of all_list) {
    if (seled_list.find(item1=>item1 === item)){
      r=r+seled+item;
    }else{
      r=r+noseled+item;
    }
  }
  return r
}

const  get_template_zip=async ()=> {
  try {
    const response = await fetch("/template.docx");
    if (!response.ok) {
      throw new Error("无法获取模板文件");
    }

    return await response.arrayBuffer();
  } catch (e) {
    alert(e)
    return null;
  }
}


const download_doc=async ()=> {
  const arrayBuffer=await get_template_zip();

  if (!arrayBuffer) {
    return;
  }



  // 先获取公共部分
  const replace_obj = {
    project_name: project_name.trim(),
    designer: designer.trim(),
    professional: make_sel( [professional],professional_list ).trim(),
    get_time: get_time.value.trim(),
  }
  // 检测公共部分不为空
  for (let [key, value] of Object.entries(replace_obj)) {
    if (/^\s*$/.test(value)) {
      alert("有未填写的内容");
      return;
    }

  }


  // 判断other中有没有重复的stage
  const seenStages = new Set(); // 用来记录已经出现过的 stages 值
  const seenNames = new Set();  // 用来记录已经出现过的 name 值

  for (let item of other.value) {
    if (!item.seled){
      continue;
    }

    if (item.stages.length<1) {
      alert('发现为空的阶段,请处理后继续');
      return
    }

    // 判断 stages 中是否有重复值
    for (let stage of item.stages) {
      if (seenStages.has(stage)) {
        alert(`发现重复的阶段: ${stage},请处理后继续`);
        return
      } else {
        seenStages.add(stage);
      }
    }
    // 判断 name 是否有重复值
    if (seenNames.has(item.name)) {
      alert(`发现重复的校审人员: "${item.name}",请处理后继续`);
      return

    } else {
      seenNames.add(item.name);
    }
  }
  let num=0;
  for (let item of other.value) {
    if (!item.seled){
      continue;
    }

    let new_replace_obj = { ...replace_obj };
    new_replace_obj.reviewer=item.name;
    new_replace_obj.stage=make_sel( item.stages,stage_list );
    // 然后就是依次修改生成下载了
    try {
      const doc = new Docxtemplater(new PizZip(arrayBuffer), {paragraphLoop: true, linebreaks: true});
      doc.render(new_replace_obj);
      const out = doc.getZip().generate({type: "blob"});
      saveAs(out, `${item.stages} ${project_name} 校审单.docx`);
      num++
    }
    catch (e) {
      alert(e)
      return null;
    }
  }

  alert(`已下载${num}份,请去下载目录查看`)
}

</script>


<template>
  <h1>校审单下载 </h1>
  <br>

  <div class="container">
    <div class="left-panel">
      <div class="form-container">
        <div class="form-group">
          <label>工程名称
            <textarea v-model="project_name" @input="saveToLocalStorage" class="full-width"></textarea>
          </label>
        </div>
        <div class="form-group">
          <label>设计人
            <input v-model="designer" @input="saveToLocalStorage" class="full-width">
          </label>
        </div>
        <div class="form-group">
          <label>专业
            <select v-model="professional" @change="saveToLocalStorage" class="full-width">
              <option v-for="item in professional_list" :key="item" :value="item">{{ item }}</option>
            </select>
          </label>
        </div>
        <div class="form-group">
          <label>接收时间
            <input v-model="get_time" @dblclick="get_now_time" class="full-width">
          </label>
        </div>
      </div>
    </div>
    <div class="right-panel">
      <div class="form-container">
        <div v-for="(item, index) in other" :key="index" class="other-group bordered" title="点击增加以增加一份校审单,点击删除以取消">
          <div class="stages">
            <label v-for="stage in stage_list" :key="stage">
              <input type="checkbox" :value="stage" v-model="item.stages" @change="saveToLocalStorage" />
              {{ stage }}
            </label>
            <label class="选择下载">
              <input type="checkbox" :value="true" v-model="item.seled" @change="saveToLocalStorage" />
              勾选下载
            </label>
          </div>
          人员名<input v-model="item.name" @input="saveToLocalStorage" class="name-input" />
          <span class="btn add-btn" @click="add_other">增加</span>
          <span class="btn del-btn" @click="del_other(index)">删除</span>
        </div>
      </div>
      <input type="button" value="点击下载" @click="download_doc" class="download-btn">
    </div>
  </div>


  <div>
    使用说明:
    <br>
    填写左侧的基础信息,接收时间会在打开页面或刷新时更新为最新的日期.
    <br>
    右侧根据实际情况填写校审人员姓名及负责阶段.
    <br>
    点击下载按钮后,会根据填写的内容下载对应的校审单.
    <br>
    每一校审项会下载一份校审单,如果取消勾选下载按钮,则会跳过该项.
    <br>
    下载后的校审单会以"阶段 项目名称 校审单.docx"的格式命名.
    除时间外,所有的输入信息均会被保存在本地,下次刷新或打开页面时会自动读取.
  </div>


</template>

<style scoped>

.container {
  width: 800px;
  display: flex;
  gap: 20px; /* 左右面板的间距 */
  padding: 20px;
  border: 2px solid #ccc; /* 外部边框 */
  border-radius: 8px;
  background: #f9f9f9; /* 背景色，使边框更明显 */

}

.选择下载{
  color: red;
}

.left-panel {
  flex: 1; /* 左侧面板宽度 */
  padding: 20px;
  border-right: 1px solid #ccc;
}

.right-panel {
  flex: 1.5; /* 右侧面板宽度增加为两倍 */
  display: flex;
  flex-direction: column;
  padding: 20px;
}

.form-container {
  background: none; /* 移除背景色，使其看起来像一个整体 */
  border-radius: 0; /* 移除圆角 */
  box-shadow: none; /* 移除阴影 */
}

.form-group, .other-group {
  margin-bottom: 15px;
}

.full-width {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.stages {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.name-input {
  margin-left: 10px;
  padding: 5px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.btn {
  margin-left: 10px;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
}

.add-btn {
  background: #007bff;
  color: white;
}

.del-btn {
  background: #dc3545;
  color: white;
}

.download-btn {
  display: block;
  width: 100%;
  padding: 10px;
  background: #28a745;
  color: white;
  text-align: center;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.bordered {
  border: 1px solid #ccc;
  padding: 10px;
  border-radius: 4px;
}

</style>