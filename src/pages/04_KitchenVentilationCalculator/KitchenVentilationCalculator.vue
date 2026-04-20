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
      <label for="pfhqcs">排风换气次数：</label>
      <input id="pfhqcs" v-model.number="pfhqcs排风换气次数" type="number" />
    </div>
    <div>
      <label for="sghpfhqcs">事故排风换气次数：</label>
      <input id="sghpfhqcs" v-model.number="sghpfhqcs事故排风换气次数" type="number" />
    </div>
    <div>
      <label>
        <input type="checkbox" v-model="zrbf自然补风" />
        自然补风
      </label>
    </div>
    <div id="result_div">
      <!-- 结果显示 -->
      <textarea readonly rows="10" cols="40" :value="computedResults" id="输出框"></textarea>
      <!-- 错误警告显示 -->
      <textarea readonly rows="10" cols="40" :value="errorResults" id="错误框"></textarea>
    </div>
  </div>
</template>

<script>
export default {
  name: 'KitchenVentilationCalculator',
  data() {
    return {
      jzmj建筑面积: 100,
      ch层高: 3.9,
      bh板厚: 0.2,
      pfhqcs排风换气次数: 36,
      sghpfhqcs事故排风换气次数: 12,
      zrbf自然补风: false,
      lfxs漏风系数: 1.1,
      zrsfsd自然送风口风速: 1
    };
  },
  computed: {
    // 净高
    jg净高() {
      return this.ch层高 - this.bh板厚;
    },
    // 总排风量 (数值)
    zpfl总排风量数值() {
      return (
        this.jzmj建筑面积 *
        this.jg净高 *
        this.pfhqcs排风换气次数 *
        this.lfxs漏风系数
      );
    },

    // 事故排风量 (数值)
    sgpfl事故排风量数值() {
      return (
        this.jzmj建筑面积 *
        this.jg净高 *
        this.sghpfhqcs事故排风换气次数 *
        this.lfxs漏风系数
      );
    },

    // 送风量 (数值)
    sfl送风量数值() {
      return (this.jbpf局部排风 + Math.max(this.qmpf全面排风, this.sgpfl事故排风量数值)) * 0.8
    },
    sfkm送风口面积(){
      return this.sfl送风量数值 / this.lfxs漏风系数 / 3600 / this.zrsfsd自然送风口风速
    },
    qmpf全面排风(){
      return this.zpfl总排风量数值 * 0.35
    },
    jbpf局部排风(){
      return this.zpfl总排风量数值 * 0.65
    },
    zbpf值班排风(){
      return this.zpfl总排风量数值 * 0.1
    },

    // 计算并返回显示结果
    computedResults() {
      let zrbfsi自然补风输出 = "";
      if(this.zrbf自然补风){
        zrbfsi自然补风输出 = `
自然送风口面积: ${this.sfl送风量数值.toFixed(2)}/${this.lfxs漏风系数}/3600/${this.zrsfsd自然送风口风速} = ${this.sfkm送风口面积.toFixed(2)} m³/h`
      }
      return `建筑面积： ${this.jzmj建筑面积} m²
层高： ${this.ch层高} m  净高： ${this.jg净高.toFixed(2)} m
总排风量: ${this.jzmj建筑面积}*${this.jg净高.toFixed(2)} * ${this.pfhqcs排风换气次数} * ${this.lfxs漏风系数} =  ${this.zpfl总排风量数值.toFixed(2)} m³/h
局部排风量: ${this.zpfl总排风量数值.toFixed(2)}*0.65 = ${this.jbpf局部排风.toFixed(2)} m³/h
全面排风量${this.qmpf全面排风 > this.sgpfl事故排风量数值 ? "(大值)" : ""}: ${this.zpfl总排风量数值.toFixed(2)}*0.35 = ${this.qmpf全面排风.toFixed(2)} m²
事故排风量${this.qmpf全面排风 < this.sgpfl事故排风量数值 ? "(大值)" : ""}: ${this.jzmj建筑面积}*${this.jg净高.toFixed(2)}*${this.sghpfhqcs事故排风换气次数}*${this.lfxs漏风系数} = ${this.sgpfl事故排风量数值.toFixed(2)} m³/h
值班排风: ${this.zpfl总排风量数值.toFixed(2)}*0.1 = ${this.zbpf值班排风.toFixed(2)} m³/h
送风量: (${this.jbpf局部排风.toFixed(2)}+${Math.max(this.qmpf全面排风, this.sgpfl事故排风量数值).toFixed(2)})*0.8 = ${this.sfl送风量数值.toFixed(2)} m³/h${zrbfsi自然补风输出}`;
    },
    errorResults(){
      let errorResults = "";
      if (this.qmpf全面排风 < this.sgpfl事故排风量数值){
        errorResults += "全面排风小于事故排风量，无法使用全面排风兼事故排风\n";
      }
      if (this.qmpf全面排风 * 0.5 > this.sgpfl事故排风量数值){
        errorResults += "全面排风大于事故排风量两倍以上，考虑是否需要单独处理\n";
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