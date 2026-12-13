// Generated from ui/desk-web/mooncode_suggestions_model_js/module.mbt by scripts/build-web.mbtx
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function $i64_trunc_f64(a) {
  if (Number.isNaN(a)) return 0n;
  if (a >= 9223372036854775807) return 9223372036854775807n;
  if (a <= -9223372036854775808) return 9223372036854775808n;
  return BigInt.asUintN(64, BigInt(Math.trunc(a)));
}
function $f64_convert_i32_u(a) {
  return a < 0 ? a + 4294967296.0 : a + 0.0;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
function _M0MPC16string10StringView16lexical__compare(self, other) {
  const self_len = self.end - self.start | 0;
  const other_len = other.end - other.start | 0;
  const min_len = self_len < other_len ? self_len : other_len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < min_len) {
      const x = self.str.charCodeAt(self.start + i | 0);
      const y = other.str.charCodeAt(other.start + i | 0);
      if (x !== y) {
        return x < y ? -1 : 1;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $compare_int(self_len, other_len);
}
function _M0MPC16string6String16lexical__compare(self, other) {
  return _M0MPC16string10StringView16lexical__compare(new _M0TPC16string10StringView(self, 0, self.length), new _M0TPC16string10StringView(other, 0, other.length));
}
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0FP36vectie14moondesk_2dweb6bridge6global(name) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name);
}
function _M0FP36vectie14moondesk_2dweb6bridge7present(item) {
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) && !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(item);
}
function _M0FP36vectie14moondesk_2dweb6bridge3get(target, key) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(target) ? _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key) : _M0FP36vectie14moondesk_2dweb6bridge7missing;
}
function _M0FP36vectie14moondesk_2dweb6bridge4call(target, name, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, name, args);
}
function _M0FP36vectie14moondesk_2dweb6bridge6invoke(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
}
function _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
}
function _M0FP36vectie14moondesk_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moondesk_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moondesk_2dweb6bridge7missing;
}
function _M0FP36vectie14moondesk_2dweb6bridge4text(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge6number(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge5truth(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [item]);
}
function _M0FP36vectie14moondesk_2dweb6bridge3add(a, b) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const _p = `${_M0FP36vectie14moondesk_2dweb6bridge4text(a)}${_M0FP36vectie14moondesk_2dweb6bridge4text(b)}`;
    return _p;
  } else {
    const _p = _M0FP36vectie14moondesk_2dweb6bridge6number(a) + _M0FP36vectie14moondesk_2dweb6bridge6number(b);
    return _p;
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge9and__then(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? f() : item;
}
function _M0FP36vectie14moondesk_2dweb6bridge9defaulted(item, f) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? f() : item;
}
function _M0FP36vectie14moondesk_2dweb6bridge6object(items) {
  const obj = _M0MP319moonbit_2dcommunity7rabbita2js6Object3new();
  const _bind = items.len;
  const _bind$2 = items.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _k = _foreach_element._0;
      const _v = _foreach_element._1;
      _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(obj, _k, _v);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return obj;
}
function _M0FP36vectie14moondesk_2dweb6bridge4list(items) {
  return items;
}
function _M0FP36vectie14moondesk_2dweb6bridge7compare(a, b, op) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const order = _M0MPC16string6String16lexical__compare(_M0FP36vectie14moondesk_2dweb6bridge4text(a), _M0FP36vectie14moondesk_2dweb6bridge4text(b));
    switch (op) {
      case "<": {
        return order < 0;
      }
      case ">": {
        return order > 0;
      }
      case "<=": {
        return order <= 0;
      }
      default: {
        return order >= 0;
      }
    }
  } else {
    const x = _M0FP36vectie14moondesk_2dweb6bridge6number(a);
    const y = _M0FP36vectie14moondesk_2dweb6bridge6number(b);
    switch (op) {
      case "<": {
        return x < y;
      }
      case ">": {
        return x > y;
      }
      case "<=": {
        return x <= y;
      }
      default: {
        return x >= y;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge4bits(a) {
  return Number(BigInt.asIntN(32, $i64_trunc_f64(_M0FP36vectie14moondesk_2dweb6bridge6number(a)))) | 0;
}
function _M0FP36vectie14moondesk_2dweb6bridge8bit__xor(a, b) {
  const _p = _M0FP36vectie14moondesk_2dweb6bridge4bits(a) ^ _M0FP36vectie14moondesk_2dweb6bridge4bits(b);
  return _p;
}
function _M0FP36vectie14moondesk_2dweb6bridge15unsigned__shift(a, b) {
  const _p = $f64_convert_i32_u(_M0FP36vectie14moondesk_2dweb6bridge4bits(a) >>> (_M0FP36vectie14moondesk_2dweb6bridge4bits(b) & 31) | 0);
  return _p;
}
function _M0FP36vectie14moondesk_2dweb32mooncode__suggestions__model__js10initialize(_bindings) {
  const v_conversation_suggestions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_suggestion_signature = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p = (arg_0) => {
    const v_answer = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "answer"), () => {
      const _p$2 = "";
      return _p$2;
    });
    const v_user = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "user"), () => {
      const _p$2 = "";
      return _p$2;
    });
    const v_status = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "status"), () => {
      const _p$2 = "";
      return _p$2;
    });
    const v_failed_command = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "failedCommand"), () => {
      const _p$2 = "";
      return _p$2;
    });
    const v_selected_path = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(arg_0, "selectedPath"), () => {
      const _p$2 = "";
      return _p$2;
    });
    const v_suggestions = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$2 = (v_id, v_label, v_text, v_reason) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_suggestions, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_id }, { _0: "label", _1: v_label }, { _0: "text", _1: v_text }, { _0: "reason", _1: v_reason }], 4))]);
    const v_add = _p$2;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_failed_command, "trim", []))) {
      const _p$3 = "failed-command";
      const _p$4 = "Fix this command";
      const _p$5 = `Investigate why this command failed and fix the cause:\n\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(v_failed_command, "trim", []), "slice", [0, 2000]))}`;
      const _p$6 = "A command in this conversation failed";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_add, [_p$3, _p$4, _p$5, _p$6]);
    }
    const _p$3 = "cancelled";
    const _p$4 = "interrupted";
    const _p$5 = "stopped";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$3, _p$4, _p$5]), "includes", [v_status]))) {
      const _p$6 = "resume";
      const _p$7 = "Continue the task";
      let _tmp;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_user, "trim", []))) {
        const _p$8 = ` The request was:\n\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(v_user, "trim", []), "slice", [0, 1600]))}`;
        _tmp = _p$8;
      } else {
        const _p$8 = "";
        _tmp = _p$8;
      }
      const _p$8 = `Continue the task from where it stopped.${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp)}`;
      const _p$9 = "The latest work was interrupted";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_add, [_p$6, _p$7, _p$8, _p$9]);
    }
    const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_answer, "trim", []));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_user, "trim", []));
      return _p$7;
    }))) {
      return v_suggestions;
    }
    const _tmp = _M0FP36vectie14moondesk_2dweb6bridge4call(v_answer, "trim", []);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$7 = "([^\\n.!?。！？]{12,180}[?？])\\s*$";
    const _p$8 = "";
    const v_question = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp, "match", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$7, _p$8])]), _M0FP36vectie14moondesk_2dweb6bridge4text(1)), "trim", []);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_question)) {
      const _p$9 = "answer-question";
      const _p$10 = "Answer the question";
      const _p$11 = `Regarding your question, “${_M0FP36vectie14moondesk_2dweb6bridge4text(v_question)}”:\n`;
      const _p$12 = "The latest answer asks a question; complete this draft with your answer";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_add, [_p$9, _p$10, _p$11, _p$12]);
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_selected_path, "trim", []))) {
      const _p$9 = "explain-file";
      const _p$10 = "Explain this file";
      const _p$11 = `Explain ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(v_selected_path, "trim", []))} in the context of our current task. Focus on the relevant code and how it works.`;
      const _p$12 = `The selected file is ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(v_selected_path, "trim", []))}`;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_add, [_p$9, _p$10, _p$11, _p$12]);
    }
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$9 = "\\b(?:changed|implemented|updated|fixed|added|refactored)\\b|修改|实现|修复|更新";
    const _p$10 = "i";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$9, _p$10]), "test", [v_answer]))) {
      const _p$11 = "review-changes";
      const _p$12 = "Review the changes";
      const _p$13 = "Review the changes you just described. Explain the behavior users will see and identify any remaining functional issues.";
      const _p$14 = "The latest answer describes implementation changes";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_add, [_p$11, _p$12, _p$13, _p$14]);
    }
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$11 = "\\b(?:next steps?|remaining|still need|to do|follow.up)\\b|下一步|待完成|仍需";
    const _p$12 = "i";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$11, _p$12]), "test", [v_answer]))) {
      const _p$13 = "next-step";
      const _p$14 = "Take the next step";
      const _p$15 = "Continue with the next unfinished product feature from your last answer. Keep the changes focused on the user workflow.";
      const _p$16 = "The latest answer identifies unfinished work";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_add, [_p$13, _p$14, _p$15, _p$16]);
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_answer, "trim", []))) {
      const _p$13 = "explain-result";
      const _p$14 = "Explain the result";
      const _p$15 = "Explain the result from your last answer with a concrete example of how I would use it.";
      const _p$16 = "Based on the latest answer in this conversation";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_add, [_p$13, _p$14, _p$15, _p$16]);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge4call(v_suggestions, "slice", [0, 3]);
  };
  v_conversation_suggestions.val = _p;
  const _p$2 = (v_input) => {
    const v_source = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_input]);
    let v_hash = 2166136261;
    let v_index = 0;
    while (true) {
      const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index, _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
        v_hash = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "imul", [_M0FP36vectie14moondesk_2dweb6bridge8bit__xor(v_hash, _M0FP36vectie14moondesk_2dweb6bridge4call(v_source, "charCodeAt", [v_index])), 16777619]);
        v_hash;
        v_index = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1);
        v_index;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge15unsigned__shift(v_hash, 0), "toString", [36]);
  };
  v_suggestion_signature.val = _p$2;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "conversationSuggestions", _1: v_conversation_suggestions.val }, { _0: "suggestionSignature", _1: v_suggestion_signature.val }], 2));
}

const deskModule = _M0FP36vectie14moondesk_2dweb32mooncode__suggestions__model__js10initialize({});
export const conversationSuggestions = deskModule["conversationSuggestions"];
export const suggestionSignature = deskModule["suggestionSignature"];
