<template>
  <div class="page-container">
    <h1>易出图图框设置</h1>
      <b>
        注意:官方版本10.0.36及以上版本已实装本功能，建议使用最新的官方版本。
      </b>
      <br>
    <div>
      选择模板文件,默认位置在<span>C:\Users\你的用户名\AppData\Local\Tulink\Yichutu\AllUsers</span>下的<span>frame</span>文件.
      <br>
      或者直接将<span>%LocalAppData%\Tulink\Yichutu\AllUsers</span>复制到地址栏后选择<span>frame</span>文件.
      <br>
      <input type="file" @change="handleFileInputChange"  accept="*">
    </div>
    
    <div>
      <p>选择定位点</p>
      指图签的位置相对图框的某个角点的距离相同
      <br>
      <input type="radio" id="option1" value="01" v-model="lr_ud">
      <label for="option1">左上</label>
      <input type="radio" id="option2" value="11" v-model="lr_ud">
      <label for="option2">右上</label>
      <br>
      <input type="radio" id="option3" value="00" v-model="lr_ud">
      <label for="option3">左下</label>
      <input type="radio" id="option4" value="10" v-model="lr_ud">
      <label for="option4">右下</label>
    </div>
    
    <div>
      选择各种图幅对应的模板
      <div v-for="(value, key) in list2" :key="key">
        <label> {{key}}及加长图幅
          <select v-model="list2[key]">
            <option v-for="option in list1" :value="option">{{option}}</option>
          </select >
        </label>
      </div>
    </div>
    
    <button @click="processFrames">点击这里处理图框</button>
    <div v-if="result">
      <p>处理完成</p>
    </div>
    
    <div>
      <button @click="saveToFile">点击这里保存为文件</button>
      <p>将下载下来的文件放回到刚才的目录覆盖原文件,(可将原文件被分到其他位置)</p>
    </div>

    <div>
      使用说明
      <br>
      1. 点击按钮选择模板文件.
      <br>
      2. 设定对齐点及每种图幅对应的模板图幅.
      <br>
      3. 点击按钮处理文件,在点击按钮下载文件.
      <br>
      4.将下载下来的文件放到对应的位置.
      <br>
      其他:提前在cad中设置至少一个对应的图框,默认是A1.
      <br>
      如果不同尺寸的图签不太一样,比如有的竖版图签子项名称的位置A0和A1的不同,可以分别设置.
      <br>
      如果相同图幅各加长尺寸之间也不相同,建议自己一个一个设置.
      <br>
      本站未考虑横版与竖版不同的情况,也不支持.
      <br>
      使用前请自行备份或导出设置.
    </div>
  </div>
</template>

<script>
import { 易出图配置文件处理管理 } from '../../components/yichutu.js'

export default {
  name: 'YichutuFrameSettings',
  data() {
    return {
      frameJson: [],
      result: null, // 处理结果
      lr_ud: '10',
      img_url: null, // 用于展示定位点选择效果
      list1: ['A0', 'A1', 'A2', 'A3', 'A4', '不处理'], // 图幅列表
      list2: {'A0': 'A1', 'A1': 'A1', 'A2': 'A1', 'A3': 'A1', 'A4': '不处理'} // 所有可能的图幅列表
    };
  },
  computed: {
    LR() {
      return parseInt(this.lr_ud[0])
    },
    UD() {
      return parseInt(this.lr_ud[1])
    },
  },
  methods: {
    saveToFile() {
      const blob = new Blob([this.result], { type: 'application/octet-stream' });

      const a = document.createElement('a');
      const url = window.URL.createObjectURL(blob);
      a.href = url;
      a.download = 'frame'; // 设置下载文件的文件名
      console.log(a)
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    },
        // 处理文件选择输入框变化事件
        handleFileInputChange(event) {
          const file = event.target.files[0];
          if (!file) return;
          this.readFileContent(file);
        },


        // 读取文件内容
        readFileContent(file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            this.frameJson = event.target.result;
          };
          reader.readAsText(file);
        },

        // 处理文件读取按钮点击事件
        handleFileRead() {
          const fileInput = this.$refs.fileInput;
          if (fileInput) {
            fileInput.click();
          }
        },
        processFrames() {
          console.log(JSON.parse(this.frameJson))
          let new_frame = 易出图配置文件处理管理(JSON.parse(this.frameJson), this.list2, this.LR, this.UD);
          // 在这里执行您的处理逻辑，并将结果赋值给 result
          console.log(new_frame)
          this.result = JSON.stringify(new_frame);
        },
      }
};
</script>

<style scoped>
.page-container {
  padding: 20px;
}

h1 {
  color: #333;
  margin-bottom: 20px;
}

button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 8px 16px;
  margin: 10px 0;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #3aa876;
}

input[type="file"] {
  margin: 10px 0;
}

label {
  margin-right: 10px;
}

select {
  margin: 5px 0;
  padding: 5px;
}
</style>