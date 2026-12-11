/**
 * This file will automatically be loaded by webpack and run in the "renderer" context.
 * To learn more about the differences between the "main" and the "renderer" context in
 * Electron, visit:
 *
 * https://electronjs.org/docs/latest/tutorial/process-model
 *
 * By default, Node.js integration in this file is disabled. When enabling Node.js integration
 * in a renderer process, please be aware of potential security implications. You can read
 * more about security risks here:
 *
 * https://electronjs.org/docs/tutorial/security
 */

import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

console.log(
  '👋 This message is being logged by the renderer process, included via webpack',
);
const d = document.getElementById("display");

let num1 = 0;
let num2 = 0;
let result = 0;
window.oper = "";
window.dis =function(num = result) {
  d.innerHTML = num;
}
window.input = function(num) {
  if(oper == "") {
    num1 = num1 * 10 + num;
    dis(num1);
  } else {
    num2 = num2 * 10 + num;
    dis(num2);
  }
}
window.allclear = function() {
  num1 = 0;
  num2 = 0;
  result = 0;
  dis()
}
window.operator = function(op='oper') {
  if (op == "+") {
    result = num1 + num2;
  } else if (op == "-") {
    result = num1 - num2;
  } else if (op == "*") {
    result = num1 * num2;
  } else if (op == "/") {
    result = num1 / num2;
  } else if (op == "%") {
    result = num1 % num2;
  }
}
window.eq = function(){
  operator(oper);
  dis();
  num1 = 0;
  num2 = 0;
  result = 0;
  oper ="";
}
window.undo = function() {
  if(oper == "") {
    num1 = Math.floor(num1 / 10);
    dis(num1);
  } else if(num2 != 0) {
    num2 = Math.floor(num2 / 10);
    dis(num2);
  }else if(num2 == 0) {
    oper = "";
    dis(num1);
  }
}
window.toggle = function() {
  if(oper == "") {
    num1 = -num1;
    dis(num1);
  } else {
    num2 = -num2;
    dis(num2);
  }
}
