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
let num1 = 0;
let num2 = 0;
let result = 0;
window.oper = "";
window.dis =function(num = result) {
  let d = document.getElementById("display");
  d.innerText = result;
}
window.allclear = function() {
  num1 = 0;
  num2 = 0;
  result = 0;
  dis()
}
window.input = function(num) {
  if (num1 == 0) {
    num1 = num;
  } 
  else{
    operator(oper,num);
  }
  result = num1;
  dis();
}
window.operator = function(op='oper',num=0) {
  if (op == "+") {
    num1 += num;
  } else if (op == "-") {
    num1 -= num;
  } else if (op == "*") {
    num1 *= num;
  } else if (op == "/") {
    num1 /= num;
  } else if (op == "%") {
    num1 %= num;
  }
}

