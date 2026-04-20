<template>
  <div id="main_div">
    <!-- 输入框 -->
    <div>
      <label for="jzmj">建筑面积：</label>
      <input id="jzmj" v-model.number="jzmj建筑面积" type="number" />
    </div>
    <div>
      <label for="ch">层高：</label>
      <input id="ch" v-model.number="ch层高" type="number" />
    </div>
    <div>
      <label for="bh">板厚：</label>
      <input id="bh" v-model.number="bh板厚" type="number" />
    </div>
    <div>
      <label>
        <input type="checkbox" v-model="zd走道" />
        走道
      </label>
      <label>
        <input type="checkbox" v-model="zrbf自然补风" />
        自然补风
      </label>
    </div>
    <div>
      <label for="qxgd">设置清晰高度：</label>
      <input id="szqxgd" v-model.number="szqxgd清晰高度"  />
    </div>
    <div>
      <label for="qxgd">最小清晰高度：</label>
      <input id="zxqxgd" :value="computed最小清晰高度.toFixed(2)" readonly type="button" @click="apply_computed最小清晰高度"  />
    </div>
    <!-- 结果显示 -->
    <div id="result_div">
      <textarea readonly rows="10" cols="40" :value="computedResults" id="输出框"></textarea>
      <textarea readonly rows="10" cols="40" :value="errorResults" id="错误框"></textarea>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NaturalSmokeExhaust',
  data() {
    return {
      jzmj建筑面积: 100,
      ch层高: 3.9,
      bh板厚: 0.2,
      zd走道: false,
      szqxgd清晰高度: 0.0,
      zrbf自然补风: false
    };
  },
  methods: {
    apply_computed最小清晰高度() {
      this.szqxgd清晰高度 = this.computed最小清晰高度;
    }
  },
  mounted() {
    // Any DOM manipulations should go here
  },
  computed: {
    // 净高
    jg净高() {
      return this.ch层高 - this.bh板厚;
    },
    // 计算最小清晰高度
    computed最小清晰高度() { 
      let qxgd1 = this.jg净高 * 0.5
      let qxgd2 = this.jg净高 * 0.1 + 1.6

      if(this.zd走道 || this.jg净高 <= 3){
        return Math.min(qxgd1, qxgd2)
      } else {
        return qxgd2
      }
    },
    // 计算最大清晰高度
    computed最大清晰高度() {
      return this.jg净高 - this.minCyc储烟仓厚度
    },
    // 实时清晰高度
    computed实选清晰高度() {
      if (this.szqxgd清晰高度) {
        return this.szqxgd清晰高度;
      }
      return this.computed最小清晰高度;
    },
    // 储烟仓厚度
    cyc储烟仓厚度() {
      return this.jg净高 - this.computed实选清晰高度;
    },
    // 最小储烟仓厚度
    minCyc储烟仓厚度() {
      return Math.max(0.5, this.jg净高 * 0.2);
    },
    // 排烟窗最低有效高度
    pyczd最低有效高度() {
      if (this.jg净高 <= 3 || this.zd走道) {
        return Math.min(this.jg净高 / 2, this.computed实选清晰高度);
      }
      return this.computed实选清晰高度;
    },
    // 排烟窗面积公式
    pyc面积公式() {
      return this.jzmj建筑面积 * 0.02;
    },
    // 自然补风窗面积
    zrbfc自然补风窗面积(){
      return this.pyc面积公式 / 2;
    },
    // 计算并返回显示结果
    computedResults() {
      let zrbfsi自然补风输出 = "";
      if(this.zrbf自然补风){
        zrbfsi自然补风输出 = `所需自然补风窗面积：${this.pyc面积公式.toFixed(2)}/2 = ${this.zrbfc自然补风窗面积.toFixed(2)} m²
实际补风窗面积：`
      }

      return `建筑面积： ${this.jzmj建筑面积} m²
层高： ${this.ch层高} m  净高： ${this.jg净高.toFixed(3)} m
清晰高度： ${this.computed实选清晰高度.toFixed(3)} m
储烟仓厚度： ${this.cyc储烟仓厚度.toFixed(3)} m
最小储烟仓厚度： ${this.minCyc储烟仓厚度.toFixed(3)} m
排烟窗最低有效高度： ${this.pyczd最低有效高度.toFixed(3)} m
所需排烟窗面积： ${this.jzmj建筑面积} * 0.02 = ${this.pyc面积公式.toFixed(3)} m²
实际排烟窗面积：
${zrbfsi自然补风输出}`;
    },
    errorResults(){
      let errorResults = "";
      if (this.minCyc储烟仓厚度 > this.cyc储烟仓厚度){
        errorResults += "储烟仓厚度小于最小储烟仓厚度，请复核设定清晰高度\n";
      }
      if (this.computed最小清晰高度 > this.computed实选清晰高度){
        errorResults += "清晰高度小于最小限制清晰高度，请复核设定清晰高度\n";
      }
      if (this.jg净高 < 2.5){
        errorResults += "净高过小，请复核输入值\n";
      }

      return errorResults ? errorResults : "无问题";
    }
  },
};
</script>

<style scoped>
label {
  display: inline-block;
  width: 200px;
  margin-bottom: 10px;
}
input {
  margin-bottom: 10px;
}
#输出框, #错误框 {
  width: 500px;
  height: auto;
}
#错误框 {
  color: red;
}
#result_div {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  /* 两列等宽  中间加个10px的空隙*/
  column-gap: 10px;
}
textarea {
  margin-top: 20px;
  width: 100%;
  height: auto;
}
#main_div {
  /* 整个div居中 */
  margin: 0 auto;
  max-width: 800px;  /* 设置最大宽度，根据需要调整 */
  width: 100%;
  padding: 20px;

  /* 内部元素左对齐 */
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

/* 隐藏所有浏览器中的输入框增减按钮 */
input[type="number"]::-webkit-outer-spin-button,
input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
/* Firefox */
input[type="number"] {
  -webkit-appearance: none;
  -moz-appearance: textfield;
  appearance: textfield;
}
</style>