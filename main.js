"use strict";
// 给变量加上类型标注，体现这是 TypeScript 而不是 JavaScript
const message = "已成功调用 TypeScript";
const box = document.getElementById("message-box");
if (box instanceof HTMLInputElement) {
    box.value = message;
}
else if (box !== null) {
    box.textContent = message;
}
