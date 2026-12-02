/**
 * [INPUT]: 依赖 ./zeng-original.js 的 mountOriginalMap() 阅读器挂载函数
 * [OUTPUT]: 在 #original-root 容器挂载曾鸣原文地图并开启 URL Hash 同步
 * [POS]: public/ 下的根首页（/）与 /ai-map/ 浏览器模块入口，附带版本参数避免旧模块缓存覆盖
 * [PROTOCOL]: Update this header on change, then check GEMINI.md
 */

import {mountOriginalMap} from './zeng-original.js?v=20261118';
mountOriginalMap(document.getElementById('original-root'),{heading:false,syncHash:true});
