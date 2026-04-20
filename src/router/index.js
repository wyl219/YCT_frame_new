import { createRouter, createWebHistory } from 'vue-router'
import YichutuFrameSettings from '../pages/01_YichutuFrameSettings/YichutuFrameSettings.vue'
import CoolingCalculator from '../pages/02_CoolingCalculator/CoolingCalculator.vue'
import FanPowerCalculator from '../pages/03_FanPowerCalculator/FanPowerCalculator.vue'
import KitchenVentilationCalculator from '../pages/04_KitchenVentilationCalculator/KitchenVentilationCalculator.vue'
import NaturalSmokeExhaust from '../pages/05_NaturalSmokeExhaust/NaturalSmokeExhaust.vue'
import AuditFormDownload from '../pages/06_AuditFormDownload/AuditFormDownload.vue'
import InsertSignatureGuide from '../pages/07_InsertSignatureGuide/InsertSignatureGuide.vue'
import TengenIlluminanceData from '../pages/08_TengenIlluminanceData/TengenIlluminanceData.vue'
import OnlyT20V7Data from '../pages/08_TengenIlluminanceData/OnlyT20V7Data.vue'

const routes = [
  {
    path: '/',
    redirect: '/fsgljs'
  },
  {
    path: '/ycttk',
    name: 'YichutuFrameSettings',
    component: YichutuFrameSettings
  },
  {
    path: '/lljs',
    name: 'CoolingCalculator',
    component: CoolingCalculator
  },
  {
    path: '/fsgljs',
    name: 'FanPowerCalculator',
    component: FanPowerCalculator
  },
  {
    path: '/cfpfjs',
    name: 'KitchenVentilationCalculator',
    component: KitchenVentilationCalculator
  },
  {
    path: '/zrpy',
    name: 'NaturalSmokeExhaust',
    component: NaturalSmokeExhaust
  },
  {
    path: '/jsdxz',
    name: 'AuditFormDownload',
    component: AuditFormDownload
  },
  {
    path: '/crqm',
    name: 'InsertSignatureGuide',
    component: InsertSignatureGuide
  },
  {
    path: '/tzzs',
    name: 'TengenIlluminanceData',
    component: TengenIlluminanceData
  },
  {
    path: '/tzzs/onlyv7',
    name: 'OnlyT20V7Data',
    component: OnlyT20V7Data
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router