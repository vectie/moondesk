// Generated from ui/desk-web/source_editor_runtime_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./source-markdown-links-ui.js"
import * as deskImport1 from "./source-json-explorer.js"
import * as deskImport2 from "./source-json-comparison-ui.js"
import * as deskImport3 from "./source-code-outline.js"
import * as deskImport4 from "./source-navigation.js"
import * as deskImport5 from "./source-position-memory.js"
import * as deskImport6 from "./ui-locale.js"
import * as deskImport7 from "./source-table-derive-ui.js"
import * as deskImport8 from "./source-table-deduplicate-ui.js"
import * as deskImport9 from "./source-table-reshape-ui.js"
function _M0TPC35async8internal9coroutine9Scheduler(param0, param1, param2, param3) {
  this.coro_id = param0;
  this.curr_coro = param1;
  this.run_later = param2;
  this.all_coros = param3;
}
function _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
function _M0TPB6Hasher(param0) {
  this.acc = param0;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0MPC16double6Double8mod__ffi = (a, b) => (a % b);
function _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.len = param1;
  this.head = param2;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function _M0TPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function _M0TPB8MutLocalGORPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP411moonbitlang5async8internal9coroutine5State4Done() {}
_M0DTP411moonbitlang5async8internal9coroutine5State4Done.prototype.$tag = 0;
var _M0DTP411moonbitlang5async8internal9coroutine5State4Done__ = new _M0DTP411moonbitlang5async8internal9coroutine5State4Done();
function _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine5State4Fail.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled() {}
_M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled.prototype.$tag = 2;
var _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled__ = new _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled();
function _M0DTP411moonbitlang5async8internal9coroutine5State7Running() {}
_M0DTP411moonbitlang5async8internal9coroutine5State7Running.prototype.$tag = 3;
var _M0DTP411moonbitlang5async8internal9coroutine5State7Running__ = new _M0DTP411moonbitlang5async8internal9coroutine5State7Running();
function _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine5State7Suspend.prototype.$tag = 4;
function _M0DTPC16result6ResultGOuRPB9CancelledE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPB9CancelledE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPB9CancelledE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid.prototype.$tag = 3;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled() {}
_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled.prototype.$tag = 2;
var _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__ = new _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled();
function _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__.prototype.$tag = 1;
function _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2.prototype.$tag = 2;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101.prototype.$tag = 3;
function _M0TP411moonbitlang5async8internal9coroutine9Coroutine(param0, param1, param2, param3, param4, param5, param6) {
  this.coro_id = param0;
  this.state = param1;
  this.shielded = param2;
  this.cancelled = param3;
  this.ready = param4;
  this.downstream = param5;
  this.loc = param6;
}
function _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2.prototype.$tag = 2;
function _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
var _M0FP411moonbitlang5async8internal11event__loop12set__timeout = (duration, f) => setTimeout(f, duration);
var _M0MP311moonbitlang5async9js__async15AbortController5abort = (controller) => controller.abort();
var _M0MP311moonbitlang5async9js__async7JsValue4then = (p, resolve, reject) => p.then(resolve, reject);
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94.prototype.$tag = 0;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95.prototype.$tag = 2;
function _M0TP311moonbitlang5async9js__async13PromiseWaiterGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2) {
  this.coro = param0;
  this.ret = param1;
  this.err = param2;
}
var _M0MP311moonbitlang5async9js__async11AbortSignal7aborted = (signal) => signal.aborted;
var _M0MP311moonbitlang5async9js__async11AbortSignal9on__abort = (signal, f) => signal.addEventListener('abort', f, { once: true });
var _M0MP311moonbitlang5async9js__async11AbortSignal23remove__abort__listener = (signal, f) => signal.removeEventListener('abort', f);
var _M0MP311moonbitlang5async9js__async7JsValue12abort__error = () => {
   const err = new Error()
   err.name = 'AbortError'
   return err
 };
var _M0MP311moonbitlang5async9js__async7JsValue12new__promise = (f) => new Promise(f);
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148.prototype.$tag = 0;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153.prototype.$tag = 2;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3.prototype.$tag = 3;
var _M0MP311moonbitlang5async9js__async7JsValue10to__string = (v) => v.toString();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10to__string = (self) => self.toString();
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined = () => undefined;
function _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(param0) {
  this.val = param0;
}
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi = (self) => self.cause;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None() {}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None();
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151.prototype.$tag = 0;
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None() {}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None();
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4Some.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186.prototype.$tag = 1;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5138State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5138State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS51319_2adefer__try_2f437(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS51319_2adefer__try_2f437.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5138State__2(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5138State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5638State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5638State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS56319_2adefer__try_2f482(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS56319_2adefer__try_2f482.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5638State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5638State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5688State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5688State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5688State__1(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5688State__1.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5188State__0(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5188State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS6358State__0(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS6358State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS6518State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS6518State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS6698State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS6698State__0.prototype.$tag = 0;
var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
function _M0FP15Error22_2ato__string__default(_e) {
  return _M0FP15Error10_2amethods[_e.$tag]._0;
}
function _M0FP15Error10to__string(_e) {
  const _f = _M0FP15Error10_2amethods[_e.$tag]._1;
  return _f(_e);
}
var _M0FP15Error13_2amethods__0 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE };
var _M0FP15Error13_2amethods__1 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP319moonbit_2dcommunity7rabbita2js7Error__E };
var _M0FP15Error13_2amethods__2 = { _0: "moonbitlang/core/builtin.Cancelled.Cancelled", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__3 = { _0: "vectie/moondesk-web/bridge.Invalid.Invalid", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error10_2amethods = [_M0FP15Error13_2amethods__0, _M0FP15Error13_2amethods__1, _M0FP15Error13_2amethods__2, _M0FP15Error13_2amethods__3];
var _M0MPB4Iter4nextN6constrS107GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4nextN6constrS108GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4IterN6constrS117GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moondesk_2dweb6bridge7missing = _M0FP36vectie14moondesk_2dweb6bridge6global("undefined");
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moondesk_2dweb6bridge11null__value = _p;
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS432 = 1;
function _M0FPB13consume4__acc(acc, input) {
  const _p$2 = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p$2 << 17 | (_p$2 >>> 15 | 0), 668265263) | 0;
}
function _M0MPB6Hasher8consume4(self, input) {
  self.acc = _M0FPB13consume4__acc(self.acc, input);
}
function _M0MPB6Hasher13combine__uint(self, value) {
  self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
  _M0MPB6Hasher8consume4(self, value);
}
function _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, start, end) {
  const len = self.length;
  const lo = start < 0 ? 0 : start > len ? len : start;
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _end = _Some;
    hi = _end < 0 ? 0 : _end > len ? len : _end;
  }
  const hi$2 = hi > lo ? hi : lo;
  return new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, lo, hi$2);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411moonbitlang5async8internal9coroutine9CoroutineEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < len) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$2 = len - 1 | 0;
    let _tmp$3 = len > 0;
    while (true) {
      const i = _tmp$2;
      const _more = _tmp$3;
      if (_more) {
        const _tmp$4 = dst_offset + i | 0;
        const _tmp$5 = src_offset + i | 0;
        if (_tmp$4 >>> 0 < dst.length) {
          dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i - 1 | 0;
        _tmp$3 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411moonbitlang5async8internal9coroutine9CoroutineEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$2;
  if (allocate_len >= 0) {
    let _tmp$3;
    if (len >= 0) {
      let _tmp$4;
      const _p$2 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
        _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$4 = false;
      }
      _tmp$3 = _tmp$4;
    } else {
      _tmp$3 = false;
    }
    _tmp$2 = _tmp$3;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$3 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$4 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$5 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$6 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0MPB6Hasher12combine__int(self, value) {
  _M0MPB6Hasher13combine__uint(self, value);
}
function _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(self, value) {
  _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher7combineGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  _M0IP411moonbitlang5async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher14Hasher_2einner(seed) {
  return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
}
function _M0MPB6Hasher6Hasher(seed$46$opt) {
  let seed;
  if (seed$46$opt === undefined) {
    seed = _M0FPB4seed;
  } else {
    const _Some = seed$46$opt;
    seed = _Some;
  }
  return _M0MPB6Hasher14Hasher_2einner(seed);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0MPB6Hasher8finalize(self) {
  return _M0FPB13finalize__acc(self.acc);
}
function _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRP411moonbitlang5async8internal9coroutine9CoroutineE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp$2;
      const _p$2 = self.charCodeAt(start);
      if (_p$2 >= 56320 && _p$2 <= 57343) {
        const _p$3 = self.charCodeAt(start - 1 | 0);
        _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp$2;
        const _p$2 = self.charCodeAt(_e);
        if (_p$2 >= 56320 && _p$2 <= 57343) {
          const _p$3 = self.charCodeAt(_e - 1 | 0);
          _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0IP016_24default__implPB4Show10to__stringGRP319moonbit_2dcommunity7rabbita2js7Error__E(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP319moonbit_2dcommunity7rabbita2js7Error__PB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, obj) {
  _M0IP319moonbit_2dcommunity7rabbita2js5ValuePB4Show6output(obj, self);
}
function _M0MPB4Iter4nextGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const _func = self.f;
  const result = _func();
  const _bind$3 = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS108GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  } else {
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS107GRP411moonbitlang5async8internal9coroutine9CoroutineE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS117GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  }
  return new _M0TPB4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView16lexical__compare(self, other) {
  const self_len = self.end - self.start | 0;
  const other_len = other.end - other.start | 0;
  const min_len = self_len < other_len ? self_len : other_len;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < min_len) {
      const x = self.str.charCodeAt(self.start + i | 0);
      const y = other.str.charCodeAt(other.start + i | 0);
      if (x !== y) {
        return x < y ? -1 : 1;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $compare_int(self_len, other_len);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
}
function _M0MPC16string6String16lexical__compare(self, other) {
  return _M0MPC16string10StringView16lexical__compare(new _M0TPC16string10StringView(self, 0, self.length), new _M0TPC16string10StringView(other, 0, other.length));
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
  return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
}
function _M0MPC16option6Option6unwrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  if (self.$tag === 0) {
    return $panic();
  } else {
    const _Some = self;
    return _Some._0;
  }
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0IPC13int3IntPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher12combine__int(hasher, self);
}
function _M0IPC16double6DoublePB3Mod3mod(self, other) {
  return _M0MPC16double6Double8mod__ffi(self, other);
}
function _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  if (self.len !== 0) {
    const _buf = self.buf;
    const _head = self.head;
    const _len = self.len;
    const cap = _buf.length;
    const head_len = cap - _head | 0;
    if (head_len >= _len) {
      const _tmp$2 = _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, _head + _len | 0);
      const _bind$3 = [];
      return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0) };
    } else {
      return { _0: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, cap), _1: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, 0, _len - head_len | 0) };
    }
  } else {
    const _bind$3 = [];
    const _tmp$2 = new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0);
    const _bind$4 = [];
    return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0) };
  }
}
function _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, allocate_len, dst_offset) {
  if (self.len !== 0) {
    const _bind$3 = _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
    const _front = _bind$3._0;
    const _back = _bind$3._1;
    const dst = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(self.buf, allocate_len, _front.end - _front.start | 0, _front.start, dst_offset);
    _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset + (_front.end - _front.start | 0) | 0, self.buf, _back.start, _back.end - _back.start | 0);
    return dst;
  } else {
    return new Array(allocate_len);
  }
}
function _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
  const len = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = len;
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? (_capacity > len ? _capacity : len) : $panic("capacity must be non-negative");
  }
  const buf = new Array(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$3) {
      const x = arr.buf[arr.start + i | 0];
      if (i >>> 0 < buf.length) {
        buf[i] = x;
      } else {
        $oob();
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(buf, len, 0);
}
function _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const _p$2 = self.buf;
  const old_cap = _p$2.length;
  const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
  const new_buf = _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, new_cap, 0);
  self.head = 0;
  self.buf = new_buf;
}
function _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  const _tmp$2 = self.len;
  const _p$2 = self.buf;
  if (_tmp$2 === _p$2.length) {
    _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
  }
  const _p$3 = self.buf;
  const cap = _p$3.length;
  const _p$4 = self.head + self.len | 0;
  const write_idx = _p$4 >= cap ? _p$4 - cap | 0 : _p$4;
  const _tmp$3 = self.buf;
  if (write_idx >>> 0 < _tmp$3.length) {
    _tmp$3[write_idx] = value;
  } else {
    $oob();
  }
  self.len = self.len + 1 | 0;
}
function _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  if (self.len > 0) {
    const _tmp$2 = self.buf;
    const _tmp$3 = self.head;
    const value = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
    const _p$2 = self.head + 1 | 0;
    const _p$3 = self.buf;
    const _p$4 = _p$3.length;
    self.head = _p$2 >= _p$4 ? _p$2 - _p$4 | 0 : _p$2;
    self.len = self.len - 1 | 0;
    return value;
  } else {
    return undefined;
  }
}
function _M0FPC13set21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind$3 = capacity$2 - 1 | 0;
  const _bind$4 = _M0FPC13set21calc__grow__threshold(capacity$2);
  const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$6 = undefined;
  return new _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
}
function _M0FPC13set21capacity__for__length(length) {
  if (length <= _M0FPC13set21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPC13set21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Set capacity overflow");
  }
}
function _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
  const _bind$3 = self.tail;
  if (_bind$3 === -1) {
    self.head = entry;
  } else {
    const _tmp$2 = self.entries;
    const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
    }
    _tmp$3.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry, new_idx) {
  const _bind$3 = entry.next;
  if (_bind$3 === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind$3;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
  let _tmp$2 = entry.psl + 1 | 0;
  let _tmp$3 = idx + 1 & self.capacity_mask;
  let _tmp$4 = entry;
  while (true) {
    const psl = _tmp$2;
    const idx$2 = _tmp$3;
    const entry$2 = _tmp$4;
    const _bind$3 = self.entries[idx$2];
    if (_bind$3 === undefined) {
      entry$2.psl = psl;
      _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind$3;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
        _tmp$2 = _curr_entry.psl + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        _tmp$4 = _curr_entry;
        continue;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, outer) {
  const hash = outer.hash;
  let _tmp$2 = 0;
  let _tmp$3 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$2;
    const idx = _tmp$3;
    const _bind$3 = self.entries[idx];
    if (_bind$3 === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind$3;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
        return undefined;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPC13set21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp$2 = old_head;
  while (true) {
    const x = _tmp$2;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, _e);
      _tmp$2 = next_in_chain;
      continue;
    }
  }
}
function _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp$2;
      const idx$2 = _tmp$3;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        let _tmp$4;
        if (_curr_entry.hash === hash) {
          const _p$2 = _curr_entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp$2 = psl$2 + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind$3 = self.tail;
  const _bind$4 = undefined;
  const entry = new _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
  _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
}
function _M0MPC13set3Set15add__with__hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp$2;
      const idx$2 = _tmp$3;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        let _tmp$4;
        if (_curr_entry.hash === hash) {
          const _p$2 = _curr_entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp$2 = psl$2 + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind$3 = self.tail;
  const _bind$4 = undefined;
  const entry = new _M0TPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
  _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
}
function _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(self, key) {
  _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(key));
}
function _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key) {
  _M0MPC13set3Set15add__with__hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(key));
}
function _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPC13set3Set3SetGRP411moonbitlang5async8internal9coroutine9CoroutineE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPC13set3Set13remove__entryGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, entry) {
  const _bind$3 = entry.prev;
  if (_bind$3 === -1) {
    self.head = entry.next;
  } else {
    const _tmp$2 = self.entries;
    const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
    }
    _tmp$3.next = entry.next;
  }
  const _bind$4 = entry.next;
  if (_bind$4 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$4;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function _M0MPC13set3Set11shift__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, idx) {
  let _tmp$2 = idx;
  while (true) {
    const cur = _tmp$2;
    const next = cur + 1 & self.capacity_mask;
    _L: {
      const _bind$3 = self.entries[next];
      if (_bind$3 === undefined) {
        break _L;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, _x, cur);
          _tmp$2 = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function _M0MPC13set3Set6removeGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(key);
  let _tmp$2 = 0;
  let _tmp$3 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$2;
    const idx = _tmp$3;
    const _bind$3 = self.entries[idx];
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _entry = _Some;
      let _tmp$4;
      if (_entry.hash === hash) {
        const _p$2 = _entry.key;
        _tmp$4 = _p$2.coro_id === key.coro_id;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        _M0MPC13set3Set13remove__entryGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, _entry);
        _M0MPC13set3Set11shift__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp$2 = i + 1 | 0;
      _tmp$3 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPC13set3Set4iterGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind$3 = curr_entry.val;
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _key = _x.key;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return _key;
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
  _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
}
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0FP411moonbitlang5async8internal9coroutine18current__coroutine() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_p$2 === undefined) {
    return $panic();
  } else {
    const _p$3 = _p$2;
    return _p$3;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  return !(_p$2.len === 0);
}
function _M0FP411moonbitlang5async8internal9coroutine10reschedule() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  const n = _p$2.len;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < n) {
      const _bind$3 = _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later);
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _coro = _Some;
        _coro.ready = false;
        const _bind$4 = _coro.state;
        if (_bind$4.$tag === 4) {
          const _Suspend = _bind$4;
          const _cont = _Suspend._0;
          _coro.state = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
          const last_coro = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
          _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = _coro;
          if (_coro.cancelled && !_coro.shielded) {
            _cont(1);
          } else {
            _cont(0);
          }
          _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = last_coro;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0IP411moonbitlang5async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
  _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
}
function _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self) {
  if (!self.ready) {
    const _bind$3 = self.state;
    if (_bind$3.$tag === 4) {
      self.ready = true;
      _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, self);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(self) {
  self.cancelled = true;
  if (!self.shielded) {
    _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self);
    return;
  } else {
    return;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel(_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_bind$3 === undefined) {
    return $panic();
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.cancelled && !_coro.shielded) {
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS432;
    }
    const _bind$4 = _coro.state;
    if (_bind$4.$tag === 3) {
      _coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(_cont);
    } else {
      $panic();
    }
    return undefined;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS438(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_cont_param === 0) {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(undefined);
  } else {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE3Err(_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__);
  }
}
function _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont, _err_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel((_cont_param) => {
    let _err;
    _L: {
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS438(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
      let _bind$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _bind$5 = _ok._0;
      } else {
        const _err$2 = _bind$4;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$5 === -1) {
        return;
      } else {
        const _Some = _bind$5;
        const _payload = _Some;
        _cont(_payload);
        return;
      }
    }
    _err_cont(_err);
  });
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(-1);
  } else {
    const _Some = _bind$3;
    const _payload = _Some;
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS438(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const coro = _State_0._1;
        const _it = _M0MPC13set3Set4iterGRP411moonbitlang5async8internal9coroutine9CoroutineE(coro.downstream);
        while (true) {
          const _bind$3 = _M0MPB4Iter4nextGRP411moonbitlang5async8internal9coroutine9CoroutineE(_it);
          if (_bind$3 === undefined) {
            break;
          } else {
            const _Some = _bind$3;
            const _coro = _Some;
            _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
            continue;
          }
        }
        return _M0MPC13set3Set6removeGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
      }
      case 1: {
        const _$42$try$47$98 = _state$2;
        const coro$2 = _$42$try$47$98._1;
        const _try_err = _$42$try$47$98._0;
        coro$2.state = new _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(_try_err);
        _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$2);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const coro$3 = _State_2._1;
        const _bind$3 = coro$3.state;
        if (_bind$3.$tag === 3) {
          coro$3.state = _M0DTP411moonbitlang5async8internal9coroutine5State4Done__;
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
          continue _L;
        }
      }
      default: {
        const _$42$cancellation_handler$47$101 = _state$2;
        const coro$4 = _$42$cancellation_handler$47$101._1;
        const _err = _$42$cancellation_handler$47$101._0;
        if (_err.$tag === 2) {
          coro$4.state = _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled__;
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(undefined, coro$4);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(_err, coro$4);
          continue _L;
        }
      }
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawn(f, loc) {
  _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id = _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id + 1 | 0;
  const _bind$3 = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
  const _bind$4 = [];
  const _bind$5 = _M0MPC13set3Set3SetGRP411moonbitlang5async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0), undefined);
  const _bind$6 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id;
  const coro = new _M0TP411moonbitlang5async8internal9coroutine9Coroutine(_bind$6, _bind$3, false, false, true, _bind$5, loc);
  const run = (_discard_) => {
    let _err;
    _L: {
      _L$2: {
        const _bind$7 = f((_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        });
        let _bind$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _bind$8 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L$2;
        }
        if (_bind$8 === -1) {
        } else {
          const _Some = _bind$8;
          const _payload = _Some;
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS452(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$cancellation_handler$47$167 = _state$2;
        const _err = _$42$cancellation_handler$47$167._0;
        if (_err.$tag === 2) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
        } else {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
        }
      }
      case 1: {
        const _$42$defer_try$47$162 = _state$2;
        const _defer = _$42$defer_try$47$162._1;
        const _err$2 = _$42$defer_try$47$162._0;
        _defer();
        _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err$2);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._1;
        const _cont_param = _State_2._0;
        _defer$2();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
      }
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE(f, _cont, _err_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.shielded) {
      let _err;
      _L: {
        const _bind$4 = f(_cont, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_payload);
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
    } else {
      _coro.shielded = true;
      const _defer = () => {
        _coro.shielded = false;
      };
      let _err;
      _L: {
        const _bind$4 = f((_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS492GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  if (_state.$tag === 0) {
    const _$42$cancellation_handler$47$176 = _state;
    const _err = _$42$cancellation_handler$47$176._0;
    if (_err.$tag === 2) {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
    }
  } else {
    const _State_1 = _state;
    const _cont_param = _State_1._0;
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, _cont, _err_cont) {
  let _err;
  _L: {
    const _bind$3 = f((_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    }, (_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    });
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      const _err$2 = _bind$3;
      _err = _err$2._0;
      break _L;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS534GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
}
function _M0FP411moonbitlang5async8internal11event__loop10reschedule() {
  const _p$2 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros;
  if (!(_p$2.size === 0)) {
    _M0FP411moonbitlang5async8internal9coroutine10reschedule();
    if (_M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task()) {
      _M0FP411moonbitlang5async8internal11event__loop12set__timeout(0, _M0FP411moonbitlang5async8internal11event__loop10reschedule);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$94 = _state$2;
        const _defer = _$42$defer_try$47$94._1;
        const _err = _$42$defer_try$47$94._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._2;
        const waiter = _State_1._1;
        const _bind$3 = waiter.err;
        let _defer_result;
        if (_bind$3 === undefined) {
          _defer_result = _M0MPC16option6Option6unwrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(waiter.ret);
        } else {
          const _Some = _bind$3;
          const _err$2 = _Some;
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err$2, _defer$2);
          continue _L;
        }
        _defer$2();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_defer_result));
      }
      default: {
        const _$42$defer_try$47$95 = _state$2;
        const _defer$3 = _$42$defer_try$47$95._2;
        const controller = _$42$defer_try$47$95._1;
        const _err$2 = _$42$defer_try$47$95._0;
        _M0MP311moonbitlang5async9js__async15AbortController5abort(controller);
        _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err$2, _defer$3);
        continue _L;
      }
    }
  }
}
function _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(promise, abort_controller, _cont, _err_cont) {
  const waiter = new _M0TP311moonbitlang5async9js__async13PromiseWaiterGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP411moonbitlang5async8internal9coroutine18current__coroutine(), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, undefined);
  const resolve = (value) => {
    waiter.ret = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(value);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
      _M0FP411moonbitlang5async8internal11event__loop10reschedule();
      return;
    }
  };
  const reject = (err) => {
    waiter.err = new _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(err);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
      _M0FP411moonbitlang5async8internal11event__loop10reschedule();
      return;
    }
  };
  _M0MP311moonbitlang5async9js__async7JsValue4then(promise, resolve, reject);
  const _defer = () => {
    waiter.coro = undefined;
  };
  if (abort_controller.$tag === 1) {
    const _Some = abort_controller;
    const _controller = _Some._0;
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine7suspend((_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some$2 = _tmp$3;
            const _payload = _Some$2._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some$2 = _tmp$3;
            const _payload = _Some$2._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some$2 = _bind$4;
        const _payload = _Some$2;
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$4;
        const _payload = _Some;
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS557GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$148 = _state$2;
        const _defer = _$42$defer_try$47$148._1;
        const _err = _$42$defer_try$47$148._0;
        _defer();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._1;
        const _cont_param = _State_1._0;
        _defer$2();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
      }
      case 2: {
        const _$42$try$47$153 = _state$2;
        const _defer$3 = _$42$try$47$153._2;
        const reject = _$42$try$47$153._1;
        const _try_err = _$42$try$47$153._0;
        if (_try_err.$tag === 2) {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148(_try_err, _defer$3);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(reject(_M0FP15Error10to__string(_try_err)), _defer$3);
          continue _L;
        }
      }
      default: {
        const _State_3 = _state$2;
        const _defer$4 = _State_3._3;
        const reject$2 = _State_3._2;
        const resolve = _State_3._1;
        const _cont_param$2 = _State_3._0;
        if (_cont_param$2.$tag === 0) {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(reject$2(_M0MP311moonbitlang5async9js__async7JsValue12abort__error()), _defer$4);
          continue _L;
        } else {
          const _Some = _cont_param$2;
          const _ret = _Some._0;
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(resolve(_ret), _defer$4);
          continue _L;
        }
      }
    }
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, abort_signal) {
  const promise = _M0MP311moonbitlang5async9js__async7JsValue12new__promise((resolve, reject) => {
    _M0FP411moonbitlang5async8internal9coroutine5spawn((_cont, _err_cont) => {
      const coro = _M0FP411moonbitlang5async8internal9coroutine18current__coroutine();
      const abort_handler = () => {
        _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(coro);
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        _M0MP311moonbitlang5async9js__async11AbortSignal9on__abort(_signal, abort_handler);
      }
      const _defer = () => {
        if (abort_signal.$tag === 1) {
          const _Some = abort_signal;
          const _signal = _Some._0;
          _M0MP311moonbitlang5async9js__async11AbortSignal23remove__abort__listener(_signal, abort_handler);
          return;
        } else {
          return;
        }
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        if (_M0MP311moonbitlang5async9js__async11AbortSignal7aborted(_signal)) {
          _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(coro);
        }
      }
      let _err;
      _L: {
        const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          const _err$2 = _bind$3;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$4 === undefined) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS623GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
    }, "src/js_async/js_async.mbt:215:13-239:7@moonbitlang/async");
  });
  _M0FP411moonbitlang5async8internal11event__loop10reschedule();
  return promise;
}
function _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, logger) {
  const _JsError = self;
  const _value = _JsError._0;
  logger.method_table.method_4(logger.self, { self: _M0MP311moonbitlang5async9js__async7JsValue10to__string(_value), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
}
function _M0IP319moonbit_2dcommunity7rabbita2js5ValuePB4Show6output(self, logger) {
  logger.method_table.method_0(logger.self, _M0MP319moonbit_2dcommunity7rabbita2js5Value10to__string(self));
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok) {
  const res = new _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined()));
  _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi(op, (v) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(v);
  }, (e) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(new _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(e));
  });
  const _bind$3 = res.val;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _v = _Ok._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(map_ok(_v));
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(_e);
  }
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok) {
  const res = new _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined()));
  _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi(op, (v) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(v);
  }, (e) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(new _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(e));
  });
  const _bind$3 = res.val;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _v = _Ok._0;
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(map_ok(_v));
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(_e);
  }
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok);
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok);
}
function _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE() {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value4null();
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__5cause(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi(_inner);
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(cause) ? new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(cause) : _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
}
function _M0IP319moonbit_2dcommunity7rabbita2js7Error__PB4Show6output(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(logger, _inner);
  const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js7Error__5cause(self);
  if (_bind$3.$tag === 1) {
    const _Some = _bind$3;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(logger, _cause_inner);
    return;
  } else {
    return;
  }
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
function _M0FP36vectie14moondesk_2dweb6bridge3put(target, key, item) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key, item);
  return item;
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
function _M0FP36vectie14moondesk_2dweb6bridge5equal(a, b) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(a) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(b) ? _M0FP36vectie14moondesk_2dweb6bridge6number(a) === _M0FP36vectie14moondesk_2dweb6bridge6number(b) : _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "is", [a, b]);
}
function _M0FP36vectie14moondesk_2dweb6bridge3add(a, b) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const _p$2 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(a)}${_M0FP36vectie14moondesk_2dweb6bridge4text(b)}`;
    return _p$2;
  } else {
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge6number(a) + _M0FP36vectie14moondesk_2dweb6bridge6number(b);
    return _p$2;
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item) : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge11alternative(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? item : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(item) ? item : f();
}
function _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? f() : new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(item);
}
function _M0FP36vectie14moondesk_2dweb6bridge9and__then(item, f) {
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(item) ? f() : item;
}
function _M0FP36vectie14moondesk_2dweb6bridge9defaulted(item, f) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? f() : item;
}
function _M0FP36vectie14moondesk_2dweb6bridge6object(items) {
  const obj = _M0MP319moonbit_2dcommunity7rabbita2js6Object3new();
  const _bind$3 = items.len;
  const _bind$4 = items.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const _foreach_element = _bind$4[_];
      const _k = _foreach_element._0;
      const _v = _foreach_element._1;
      _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(obj, _k, _v);
      _tmp$2 = _ + 1 | 0;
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
function _M0FP36vectie14moondesk_2dweb6bridge7entries(item) {
  const items = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [item]);
  const _p$2 = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(items, "length");
  if (_p$2 <= 0) {
    return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  } else {
    const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$2);
    let _tmp$2 = 0;
    while (true) {
      const _p$4 = _tmp$2;
      if (_p$4 < _p$2) {
        const _p$5 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(items, _p$4);
        _p$3.buf[_p$4] = _p$5;
        _tmp$2 = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$3;
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6spread(items) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(items), "flat", []);
}
function _M0FP36vectie14moondesk_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(item, "call")) ? "function" : "object";
}
function _M0FP36vectie14moondesk_2dweb6bridge7attempt(action) {
  let result;
  let _try_err;
  _L: {
    _L$2: {
      const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
        const _p$2 = action();
        return _p$2;
      }, undefined);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        result = _ok._0;
      } else {
        const _err = _bind$3;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _Error_ = _try_err;
    const _cause = _Error_._0;
    return new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause);
  }
  return new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(result);
}
function _M0FP36vectie14moondesk_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moondesk_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moondesk_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoondesk_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS821(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "0"))) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "1")));
  } else {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "1"));
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge4wait(action, _cont, _err_cont) {
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Promise");
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7checked(action);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const promise = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "resolve", [_tmp$3]);
  const _p$2 = (data) => _M0FP36vectie14moondesk_2dweb6bridge4list([true, data]);
  const _p$3 = (cause) => _M0FP36vectie14moondesk_2dweb6bridge4list([false, cause]);
  const guarded = _M0FP36vectie14moondesk_2dweb6bridge4call(promise, "then", [_p$2, _p$3]);
  const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(guarded, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__, (_cont_param) => {
    let _err;
    _L: {
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS821(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_cont_param));
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        const _err$2 = _bind$5;
        _err = _err$2._0;
        break _L;
      }
      const _tmp$5 = _tmp$4;
      if (_tmp$5.$tag === 1) {
        const _Some = _tmp$5;
        const _payload = _Some._0;
        _cont(_payload);
        return;
      } else {
        return;
      }
    }
    _err_cont(_err);
  }, _err_cont);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _tmp$4;
  if (_tmp$5.$tag === 1) {
    const _Some = _tmp$5;
    const _payload = _Some._0;
    return _M0FP36vectie14moondesk_2dweb6bridge4waitN16_2aasync__driverS821(new _M0DTP36vectie14moondesk_2dweb6bridge42_24vectie_2fmoondesk_2dweb_2fbridge_2ewaitL5StateS2008State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS840(_state) {
  const _$42$try$47$151 = _state;
  const _try_err = _$42$try$47$151._0;
  let cause;
  _L: {
    switch (_try_err.$tag) {
      case 2: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_try_err);
      }
      case 1: {
        const _Error_ = _try_err;
        const _cause = _Error_._0;
        cause = _cause;
        break _L;
      }
      case 3: {
        const _Invalid = _try_err;
        const _cause$2 = _Invalid._0;
        cause = _cause$2;
        break _L;
      }
      default: {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$2 = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6reject(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$2]))));
      }
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6reject(cause)));
}
function _M0FP36vectie14moondesk_2dweb6bridge7promise(action) {
  const _p$2 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE((_cont, _err_cont) => {
    let _err;
    _L: {
      const _bind$3 = action(_cont, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS840(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_cont_param));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      const _tmp$3 = _tmp$2;
      if (_tmp$3.$tag === 1) {
        const _Some = _tmp$3;
        const _payload = _Some._0;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7promiseN16_2aasync__driverS840(new _M0DTP36vectie14moondesk_2dweb6bridge45_24vectie_2fmoondesk_2dweb_2fbridge_2epromiseL5StateS21412_2atry_2f151(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p$2;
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
function _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS870(_state) {
  if (_state.$tag === 0) {
    const _State_0 = _state;
    const _cont_param = _State_0._0;
    return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(_cont_param));
  } else {
    const _$42$try$47$186 = _state;
    const _try_err = _$42$try$47$186._0;
    switch (_try_err.$tag) {
      case 2: {
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE3Err(_try_err);
      }
      case 1: {
        const _Error_ = _try_err;
        const _cause = _Error_._0;
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause));
      }
      case 3: {
        const _Invalid = _try_err;
        const _cause$2 = _Invalid._0;
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause$2));
      }
      default: {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$2 = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$2])));
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__async(action, _cont, _err_cont) {
  let _err;
  _L: {
    const _bind$3 = action((_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS870(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    }, (_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS870(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    });
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      const _err$2 = _bind$3;
      _err = _err$2._0;
      break _L;
    }
    if (_bind$4 === undefined) {
      return new _M0DTPC16result6ResultGORPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueERPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS870(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS870(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
}
function _M0FP36vectie14moondesk_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moondesk_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moondesk_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moondesk_2dweb20workspace__observers14in__transcript(target) {
  const element = _M0FP36vectie14moondesk_2dweb6bridge7present(_M0FP36vectie14moondesk_2dweb6bridge3get(target, "closest")) ? target : _M0FP36vectie14moondesk_2dweb6bridge3get(target, "parentElement");
  const _p$2 = ".mooncode-transcript-list";
  return _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge10method__if(element, "closest", [_p$2]));
}
function _M0FP36vectie14moondesk_2dweb20workspace__observers16transcript__only(records) {
  const size = _M0FP36vectie14moondesk_2dweb6bridge3get(records, "length");
  if (!_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(size)) {
    return false;
  }
  const count = size;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < count) {
      if (!_M0FP36vectie14moondesk_2dweb20workspace__observers14in__transcript(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(records, i), "target"))) {
        return false;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count > 0;
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js19sync__code__outline(bindings, v_sync_code_outline, v_semantic_context, v_outline_cache) {
  const _p$2 = (v_parts) => {
    const v_filter = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_entries = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
    const _p$3 = "[data-code-outline]";
    let v_panel = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$3]);
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_panel);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$5 = "div";
      v_panel = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "createElement", [_p$5]);
      v_panel;
      const _tmp$4 = v_panel;
      const _p$6 = "data-code-outline";
      const _p$7 = "";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "setAttribute", [_p$6, _p$7]);
      const _tmp$5 = v_panel;
      const _p$8 = "aria-label";
      const _p$9 = "Local code declaration outline";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "setAttribute", [_p$8, _p$9]);
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$10 = "input";
      const v_filter$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "createElement", [_p$10]);
      const _p$11 = "data-code-outline-filter";
      const _p$12 = "";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_filter$2, "setAttribute", [_p$11, _p$12]);
      const _p$13 = "Filter declarations";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_filter$2, "placeholder", _p$13);
      const _p$14 = "aria-label";
      const _p$15 = "Filter local code declarations";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_filter$2, "setAttribute", [_p$14, _p$15]);
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$16 = "p";
      const v_status = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "createElement", [_p$16]);
      const _p$17 = "data-code-outline-status";
      const _p$18 = "";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_status, "setAttribute", [_p$17, _p$18]);
      const _p$19 = "role";
      const _p$20 = "status";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_status, "setAttribute", [_p$19, _p$20]);
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$21 = "div";
      const v_list = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "createElement", [_p$21]);
      const _p$22 = "data-code-outline-list";
      const _p$23 = "";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_list, "setAttribute", [_p$22, _p$23]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel, "append", [v_filter$2, v_status, v_list]);
      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
      const _p$24 = ".source-edit-tools .source-quiet-disclosure-body";
      const v_tools = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "querySelector", [_p$24]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"));
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_tools, "append", [v_panel]);
    }
    const _tmp$3 = v_panel;
    const _p$5 = "[data-code-outline-filter]";
    v_filter.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "querySelector", [_p$5]);
    const v_context = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [v_parts]);
    const _p$6 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspaceId"))}\u0000${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"))}`;
    const v_identity = _p$6;
    const v_previous = _M0FP36vectie14moondesk_2dweb6bridge4call(v_outline_cache.val, "get", [v_panel]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_previous, () => {
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "identity"), v_identity);
      return _p$7;
    }))) {
      const _tmp$4 = v_filter.val;
      const _p$7 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "value", _p$7);
    }
    const _p$7 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_identity)}\u0000${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "language"))}\u0000${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"))}\u0000${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_filter.val, "value"))}\u0000${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"))}`;
    const v_signature = _p$7;
    const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "signature"), v_signature);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$8)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_outline = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "codeOutline"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "language")]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_outline, "entries");
    const _p$9 = (v_entry) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "name"), "toLowerCase", []), "includes", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_filter.val, "value"), "toLowerCase", [])]);
    v_entries.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "filter", [_p$9]);
    const _tmp$5 = v_panel;
    const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_outline, "supported"));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$5, "hidden", _p$10);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_filter.val, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_outline, "unavailable")])));
    const _tmp$6 = v_panel;
    const _p$11 = "[data-code-outline-status]";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "querySelector", [_p$11]), "textContent", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_outline, "unavailable"), () => {
      const _p$12 = `Local declaration hints · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entries.val, "length"))} matching; showing ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_entries.val, "length"), 100]))}. Not compiler symbols.`;
      return _p$12;
    }));
    const _tmp$7 = v_panel;
    const _p$12 = "[data-code-outline-list]";
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "querySelector", [_p$12]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_entries.val, "slice", [0, 100]);
    const _p$13 = (v_entry) => {
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$14 = "button";
      const v_button = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "createElement", [_p$14]);
      const _p$15 = "button";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "type", _p$15);
      const _p$16 = "secondary-button";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "className", _p$16);
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "dataset");
      const _p$17 = "source-code-outline-select";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$12, "action", _p$17);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "dataset"), "codeOutlineStart", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "start")]));
      const _p$18 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "kind"))} ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "name"))} · L${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "line"))}`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "textContent", _p$18);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "disabled", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"));
      return v_button;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "replaceChildren", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "map", [_p$13])])]));
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_outline_cache.val, "set", [v_panel, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "identity", _1: v_identity }, { _0: "signature", _1: v_signature }, { _0: "text", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value") }, { _0: "entries", _1: v_entries.val }], 4))]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_sync_code_outline.val = _p$2;
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js21select__code__outline(v_select_code_outline, v_outline_cache, v_semantic_context, v_sync_code_outline, v_reveal_source_location) {
  const _p$2 = (v_parts, v_action) => {
    const v_entry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$3, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled")))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
    const _p$4 = "[data-code-outline]";
    const v_panel = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$4]);
    const v_snapshot = _M0FP36vectie14moondesk_2dweb6bridge4call(v_outline_cache.val, "get", [v_panel]);
    const v_context = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [v_parts]);
    const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_snapshot);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$5, () => {
      const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_snapshot, "text"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"));
      return _p$6;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_snapshot, "identity");
      const _p$6 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspaceId"))}\u0000${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"))}`;
      const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$6);
      return _p$7;
    }))) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_code_outline.val, [v_parts]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_snapshot, "entries");
    const _p$6 = (v_entry$2) => {
      const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry$2, "start"), _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "codeOutlineStart")]));
      return _p$7;
    };
    v_entry.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "find", [_p$6]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_entry.val)) {
      const _tmp$4 = v_reveal_source_location.val;
      const object_14352 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moondesk_2dweb6bridge3put(object_14352, "path", _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_14352, v_entry.val]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [v_parts, object_14352]);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_select_code_outline.val = _p$2;
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js19navigation__message(v_navigation_message) {
  const _p$2 = (v_parts, v_message) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
    const _p$3 = "[data-source-navigation-status]";
    const v_status = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$3]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_status, () => {
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_status, "textContent"), v_message);
      return _p$4;
    }))) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_status, "textContent", v_message);
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_navigation_message.val = _p$2;
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js16sync__navigation(v_sync_navigation, v_navigation, v_semantic_context) {
  const _p$2 = (v_parts) => {
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_navigation.val, "context", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [v_parts]), "workspaceId")]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
    const _p$3 = "[data-source-navigation]";
    let v_toolbar = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$3]);
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_toolbar);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$5 = "div";
      v_toolbar = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "createElement", [_p$5]);
      v_toolbar;
      const _tmp$4 = v_toolbar;
      const _p$6 = "source-editor-toolbar";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$4, "className", _p$6);
      const _tmp$5 = v_toolbar;
      const _p$7 = "data-source-navigation";
      const _p$8 = "";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "setAttribute", [_p$7, _p$8]);
      const _tmp$6 = v_toolbar;
      const _p$9 = "aria-label";
      const _p$10 = "Source location navigation";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "setAttribute", [_p$9, _p$10]);
      const _p$11 = "back";
      const _p$12 = "Back to location";
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$11, _p$12]);
      const _p$13 = "forward";
      const _p$14 = "Forward to location";
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$13, _p$14]);
      const _p$15 = "cancel";
      const _p$16 = "Cancel navigation";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$7, _tmp$8, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$15, _p$16])]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$9 = 0;
      while (true) {
        const _ = _tmp$9;
        if (_ < _bind$4) {
          const item_27096 = _bind$5[_];
          const v_action = _M0FP36vectie14moondesk_2dweb6bridge3get(item_27096, "0");
          const v_label = _M0FP36vectie14moondesk_2dweb6bridge3get(item_27096, "1");
          const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
          const _p$17 = "button";
          const v_button = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "createElement", [_p$17]);
          const _p$18 = "button";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "type", _p$18);
          const _p$19 = "secondary-button";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "className", _p$19);
          const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "dataset");
          const _p$20 = `source-navigation-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_action)}`;
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "action", _p$20);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "textContent", v_label);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_toolbar, "append", [v_button]);
          _tmp$9 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$17 = "input";
      const v_input = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "createElement", [_p$17]);
      const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "dataset");
      const _p$18 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$11, "sourceLocation", _p$18);
      const _p$19 = "Line:column";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_input, "placeholder", _p$19);
      const _p$20 = "aria-label";
      const _p$21 = "Go to source line and UTF-16 column";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "setAttribute", [_p$20, _p$21]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_toolbar, "append", [v_input]);
      const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$22 = "button";
      const v_go = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "createElement", [_p$22]);
      const _p$23 = "button";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_go, "type", _p$23);
      const _p$24 = "secondary-button";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_go, "className", _p$24);
      const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_go, "dataset");
      const _p$25 = "source-navigation-go";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$13, "action", _p$25);
      const _p$26 = "Go to location";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_go, "textContent", _p$26);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_toolbar, "append", [v_go]);
      const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$27 = "span";
      const v_status = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "createElement", [_p$27]);
      const _p$28 = "data-source-navigation-status";
      const _p$29 = "";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_status, "setAttribute", [_p$28, _p$29]);
      const _p$30 = "role";
      const _p$31 = "status";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_status, "setAttribute", [_p$30, _p$31]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_toolbar, "append", [v_status]);
      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
      const _p$32 = ".source-edit-tools .source-quiet-disclosure-body";
      const v_tools = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "querySelector", [_p$32]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"));
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_tools, "append", [v_toolbar]);
    }
    const _p$5 = "back";
    const _p$6 = "forward";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_28234 = _bind$5[_];
        const _tmp$4 = v_toolbar;
        const _p$7 = `[data-action=\"source-navigation-${_M0FP36vectie14moondesk_2dweb6bridge4text(item_28234)}\"]`;
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$7]), "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_navigation.val, "pending")])), () => {
          const _p$8 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_navigation.val, _M0FP36vectie14moondesk_2dweb6bridge4text(item_28234)), "length"), 0);
          return _p$8;
        }));
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = v_toolbar;
    const _p$7 = "[data-action=\"source-navigation-cancel\"]";
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "querySelector", [_p$7]);
    const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_navigation.val, "pending"));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$5, "disabled", _p$8);
    const _tmp$6 = v_toolbar;
    const _p$9 = "[data-action=\"source-navigation-go\"]";
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "querySelector", [_p$9]), "disabled", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"));
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_sync_navigation.val = _p$2;
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js16navigate__action(bindings, v_navigate_action, v_navigation, v_navigation_message, v_sync_navigation, v_reveal_source_location, v_semantic_context) {
  const _p$2 = (v_parts, v_action) => {
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$4 = "cancel";
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_action, _p$4);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_navigation.val, "cancel", []);
      const _tmp$2 = v_navigation_message.val;
      const _p$6 = "Navigation canceled";
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [v_parts, _p$6]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_navigation.val, [v_parts]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$6 = "go";
    const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_action, _p$6);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseSourceLocation");
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
        const _p$8 = "[data-source-location]";
        const v_location = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "querySelector", [_p$8]), "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value")]);
        const _tmp$4 = v_reveal_source_location.val;
        const object_29090 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_29090, "path", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [v_parts]), "path"));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_29090, v_location]);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [v_parts, object_29090]);
        return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
      });
      if (_bind$3.$tag === 1) {
        const _Ok = _bind$3;
        const _x = _Ok._0;
        if (_x.$tag === 1) {
          const _Some = _x;
          const _result = _Some._0;
          return _result;
        }
      } else {
        const _Err = _bind$3;
        const _failure = _Err._0;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_navigation_message.val, [v_parts, _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message")]);
      }
    } else {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_navigation.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_action));
      const _p$8 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
      const v_target = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$2, "at", [_p$8]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_target, () => {
        const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_navigation.val, "pending"));
        return _p$9;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reveal_source_location.val, [v_parts, v_target, v_action]);
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_navigate_action.val = _p$2;
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js24reveal__source__location(v_reveal_source_location, v_semantic_context, v_navigation, v_navigation_snapshot, v_navigation_message, v_sync_navigation, v_apply_pending_reveal) {
  const _p$2 = (v_parts, v_location, arg_2) => {
    const v_direction = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => {
      const _p$3 = "jump";
      return _p$3;
    });
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "path"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$3, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled")))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_context = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [v_parts]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_navigation.val, "context", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspaceId")]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_navigation.val, "begin", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_navigation_snapshot.val, [v_parts]), v_location, v_direction]);
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "path"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
      const _p$5 = "[data-testid=\"source-path\"]";
      const v_path_input = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$5]);
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
      const _p$6 = "[data-testid=\"source-open\"]";
      const v_open = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "querySelector", [_p$6]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [v_path_input]), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLButtonElement"), "prototype"), "isPrototypeOf", [v_open])), () => {
        const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_open, "disabled"));
        return _p$7;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_path_input, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "path"));
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
        const _p$7 = "input";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_path_input, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$7, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_open, "click", []);
        const _tmp$5 = v_navigation_message.val;
        const _p$8 = `Opening ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "path"))}…`;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [v_parts, _p$8]);
      } else {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_navigation.val, "cancel", []);
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_navigation.val, [v_parts]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_apply_pending_reveal.val, [v_parts]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_reveal_source_location.val = _p$2;
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js32install__source__editor__runtime(bindings, v_install_source_editor_runtime, v_installed, v_editor_parts, v_sync_code_outline, v_navigation, v_sync_editor, v_close_completions, v_remember_position, v_accept_completion, v_completion_state, v_reveal_source_location, v_select_code_outline, v_navigate_action, v_run_compiler_diagnostics, v_run_definition_lookup, v_run_references_lookup, v_show_completions, v_semantic_context, v_reveal_local_definition, v_move_completion) {
  const _p$2 = (arg_0) => {
    const v_schedule_frame = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => {
      const _p$3 = (v_callback) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("requestAnimationFrame"), [v_callback]);
      return _p$3;
    });
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_installed.val)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    v_installed.val = true;
    v_installed.val;
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$3 = "input";
    const _p$4 = (v_event) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => {
        const _p$5 = "column";
        const _p$6 = "delimiter";
        const _p$7 = "part";
        const _p$8 = "name";
        const _p$9 = "trim";
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6, _p$7, _p$8, _p$9]);
        const _p$10 = (v_name) => {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
          const _p$11 = `[data-table-derive-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}]`;
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "matches", [_p$11]);
        };
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "some", [_p$10]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "changeTableDerive"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")])]);
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$5 = "[data-table-deduplicate-key]";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "matches", [_p$5]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "changeTableDeduplicate"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")])]);
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => {
        const _p$5 = "measure";
        const _p$6 = "variable";
        const _p$7 = "value";
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6, _p$7]);
        const _p$8 = (v_name) => {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
          const _p$9 = `[data-table-reshape-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}]`;
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "matches", [_p$9]);
        };
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "some", [_p$8]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "changeTableReshape"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")])]);
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => {
        const _p$5 = "field";
        const _p$6 = "type";
        const _p$7 = "direction";
        const _p$8 = "missing";
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6, _p$7, _p$8]);
        const _p$9 = (v_name) => {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
          const _p$10 = `[data-json-order-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}]`;
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "matches", [_p$10]);
        };
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "some", [_p$9]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "changeJsonOrder"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")])]);
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => {
        const _p$5 = "destination";
        const _p$6 = "key";
        const _p$7 = "position";
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6, _p$7]);
        const _p$8 = (v_name) => {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
          const _p$9 = `[data-json-copy-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}]`;
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "matches", [_p$9]);
        };
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "some", [_p$8]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "changeJsonCopy"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")])]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => {
        const _p$5 = "destination";
        const _p$6 = "key";
        const _p$7 = "position";
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6, _p$7]);
        const _p$8 = (v_name) => {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
          const _p$9 = `[data-json-move-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}]`;
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "matches", [_p$9]);
        };
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "some", [_p$8]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "changeJsonMove"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")])]);
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$5 = "[data-markdown-links-replacement]";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "matches", [_p$5]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "changeMarkdownLinks"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")])]);
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$5 = "[data-json-compare-reference]";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "matches", [_p$5]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "changeJsonComparison"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")])]);
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")])), () => {
        const _p$5 = "key";
        const _p$6 = "position";
        const _p$7 = "value";
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6, _p$7]);
        const _p$8 = (v_name) => {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
          const _p$9 = `[data-json-insert-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_name)}]`;
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "matches", [_p$9]);
        };
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "some", [_p$8]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "changeJsonInsertion"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")])]);
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$5 = "[data-json-replacement]";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "matches", [_p$5]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "changeJsonReplacement"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")])]);
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$5 = "[data-code-outline-filter]";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "matches", [_p$5]);
      }))) {
        const v_parts = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_code_outline.val, [v_parts]);
        }
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$5 = "[data-testid=\"source-editor-input\"]";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "matches", [_p$5]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_navigation.val, "cancel", []);
        const v_parts = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts)) {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "dataset");
          const _p$5 = "true";
          _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$3, "sourceRuntimeDirty", _p$5);
        }
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_editor.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_close_completions.val, []);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "addEventListener", [_p$3, _p$4, true]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$5 = "scroll";
    const _p$6 = (v_event) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$7 = "[data-testid=\"source-editor-input\"]";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "matches", [_p$7]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_editor.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_remember_position.val, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")])]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "addEventListener", [_p$5, _p$6, true]);
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$7 = "select";
    const _p$8 = (v_event) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]), () => {
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$9 = "[data-testid=\"source-editor-input\"]";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "matches", [_p$9]);
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_remember_position.val, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")])]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "addEventListener", [_p$7, _p$8, true]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$9 = "click";
    const _p$10 = (v_event) => {
      let v_completion;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]))) {
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$11 = "[data-completion-index]";
        v_completion = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "closest", [_p$11]);
      } else {
        v_completion = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_completion]))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_accept_completion.val, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion, "dataset"), "completionIndex")])]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_completion_state.val, () => {
        const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "parts"), "editor"));
        return _p$11;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_close_completions.val, []);
      }
      let v_location;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]))) {
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$11 = "[data-semantic-path]";
        v_location = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "closest", [_p$11]);
      } else {
        v_location = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_location]))) {
        const v_parts = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_location]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reveal_source_location.val, [v_parts, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "dataset"), "semanticPath"), () => {
            const _p$11 = "";
            return _p$11;
          }) }, { _0: "line", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "dataset"), "semanticLine"), () => 1)]) }, { _0: "column", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "dataset"), "semanticColumn"), () => 1)]) }], 3))]);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      let v_action;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target")]))) {
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
        const _p$11 = "[data-action]";
        v_action = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "closest", [_p$11]);
      } else {
        v_action = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      }
      const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_action]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
      const _p$12 = "source-table-derive-";
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "startsWith", [_p$12]))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "actTableDerive"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_action]), v_action]);
      }
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
      const _p$13 = "source-table-deduplicate-";
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "startsWith", [_p$13]))) {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "actTableDeduplicate"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_action]), v_action]);
      } else {
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
        const _p$14 = "source-table-reshape-";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "startsWith", [_p$14]))) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "actTableReshape"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_action]), v_action]);
        } else {
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
          const _p$15 = "source-markdown-links-";
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "startsWith", [_p$15]))) {
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "actMarkdownLinks"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_action]), v_action, v_reveal_source_location.val]);
          } else {
            const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
            const _p$16 = "source-json-compare-";
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "startsWith", [_p$16]))) {
              _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "actJsonComparison"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_action]), v_action, v_reveal_source_location.val]);
            } else {
              const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
              const _p$17 = "source-json-";
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "startsWith", [_p$17]))) {
                _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "actJsonExplorer"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_action]), v_action, v_reveal_source_location.val]);
              } else {
                const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
                const _p$18 = "source-code-outline-select";
                const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$12, _p$18);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
                  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_select_code_outline.val, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_action]), v_action]);
                } else {
                  const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
                  const _p$20 = "source-navigation-";
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$13, "startsWith", [_p$20]))) {
                    const _tmp$14 = v_navigate_action.val;
                    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_action]);
                    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
                    const _p$21 = "source-navigation-";
                    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_tmp$15, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$16, "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(_p$21, "length")])]);
                  } else {
                    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
                    const _p$21 = "source-latex-build";
                    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$14, _p$21);
                    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$22, () => {
                      const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "disabled"));
                      return _p$23;
                    }))) {
                      const v_parts = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_action]);
                      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts)) {
                        const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./moonstem-preview-runtime.js"), []);
                        const _p$23 = (v_module) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_module, "buildMoonStemPreview", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface")]);
                        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "then", [_p$23]);
                      }
                    } else {
                      const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
                      const _p$23 = "source-compiler-check";
                      const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$15, _p$23);
                      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
                        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_run_compiler_diagnostics.val, [v_action]);
                      } else {
                        const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
                        const _p$25 = "source-go-definition";
                        const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$16, _p$25);
                        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$26)) {
                          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_run_definition_lookup.val, [v_action]);
                        } else {
                          const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_action, "dataset"), "action");
                          const _p$27 = "source-find-references";
                          const _p$28 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$17, _p$27);
                          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$28)) {
                            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_run_references_lookup.val, [v_action]);
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "addEventListener", [_p$9, _p$10, true]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$11 = "keydown";
    const _p$12 = (v_event) => {
      const v_editor = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "target");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [v_editor]), () => {
        const _p$13 = "[data-json-pointer]";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_editor, "matches", [_p$13]);
      }), () => {
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
        const _p$13 = "Enter";
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$13);
        return _p$14;
      }), () => {
        const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "isComposing"));
        return _p$13;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
        const v_parts = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_editor]);
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
        const _p$13 = "[data-action=\"source-json-go\"]";
        const v_action = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$7, "querySelector", [_p$13]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_action)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "actJsonExplorer"), [v_parts, v_action, v_reveal_source_location.val]);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLInputElement"), "prototype"), "isPrototypeOf", [v_editor]), () => {
        const _p$13 = "[data-source-location]";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_editor, "matches", [_p$13]);
      }), () => {
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
        const _p$13 = "Enter";
        const _p$14 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$13);
        return _p$14;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
        const _tmp$7 = v_navigate_action.val;
        const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_editor]);
        const _p$13 = "go";
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_tmp$8, _p$13]);
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [v_editor]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$13, () => {
        const _p$14 = "[data-testid=\"source-editor-input\"]";
        const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_editor, "matches", [_p$14]));
        return _p$15;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "isComposing"))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "metaKey"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "ctrlKey")), () => {
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key"), "toLowerCase", []);
        const _p$14 = "g";
        const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$14);
        return _p$15;
      }), () => {
        const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "altKey"));
        return _p$14;
      }), () => {
        const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "shiftKey"));
        return _p$14;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_editor]), "surface");
        const _p$14 = "[data-source-location]";
        _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$7, "querySelector", [_p$14]), "focus", []);
      } else {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "altKey"), () => {
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
          const _p$14 = "ArrowLeft";
          const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$14);
          return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$15, () => {
            const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
            const _p$16 = "ArrowRight";
            const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$8, _p$16);
            return _p$17;
          });
        }))) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
          const _tmp$7 = v_navigate_action.val;
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_editor]);
          let _tmp$9;
          const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
          const _p$14 = "ArrowLeft";
          const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$10, _p$14);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
            const _p$16 = "back";
            _tmp$9 = _p$16;
          } else {
            const _p$16 = "forward";
            _tmp$9 = _p$16;
          }
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_tmp$8, _tmp$9]);
        } else {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "metaKey"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "ctrlKey")), () => {
            const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "code");
            const _p$14 = "Space";
            const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$14);
            return _p$15;
          }))) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_show_completions.val, [v_editor]);
          } else {
            const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
            const _p$14 = "F12";
            const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$14);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$15, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "shiftKey")))) {
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_editor])]), "available"))) {
                _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_run_references_lookup.val, [v_editor]);
              }
            } else {
              const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
              const _p$16 = "F12";
              const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$8, _p$16);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_editor])]), "available"))) {
                  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_run_definition_lookup.val, [v_editor]);
                } else {
                  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reveal_local_definition.val, [v_editor]);
                }
              } else {
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_completion_state.val, () => {
                  const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
                  const _p$18 = "ArrowDown";
                  const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$9, _p$18);
                  return _p$19;
                }))) {
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
                  _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_move_completion.val, [1]);
                } else {
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_completion_state.val, () => {
                    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
                    const _p$18 = "ArrowUp";
                    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$9, _p$18);
                    return _p$19;
                  }))) {
                    _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
                    const _tmp$9 = v_move_completion.val;
                    const _p$18 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
                    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$18]);
                  } else {
                    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_completion_state.val, () => {
                      const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
                      const _p$18 = "Enter";
                      const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$9, _p$18);
                      return _p$19;
                    }))) {
                      _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
                      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_accept_completion.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "selected")]);
                    } else {
                      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_completion_state.val, () => {
                        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
                        const _p$18 = "Escape";
                        const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$9, _p$18);
                        return _p$19;
                      }))) {
                        _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
                        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_close_completions.val, []);
                      } else {
                        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_completion_state.val, () => {
                          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
                          const _p$18 = "Tab";
                          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$9, _p$18);
                          return _p$19;
                        }))) {
                          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_close_completions.val, []);
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "addEventListener", [_p$11, _p$12, true]);
    const v_editor_sync_pending = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _p$13 = () => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_editor_sync_pending.val)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      v_editor_sync_pending.val = true;
      v_editor_sync_pending.val;
      const _p$14 = () => {
        v_editor_sync_pending.val = false;
        v_editor_sync_pending.val;
        const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
        const _p$15 = "[data-testid=\"source-editor-input\"]";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "querySelectorAll", [_p$15]));
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$8 = 0;
        while (true) {
          const _ = _tmp$8;
          if (_ < _bind$4) {
            const item_41767 = _bind$5[_];
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_editor.val, [item_41767]);
            _tmp$8 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_schedule_frame, [_p$14]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_schedule_editor_sync = _p$13;
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6global("MutationObserver");
    const _p$14 = (v_records) => {
      if (_M0FP36vectie14moondesk_2dweb20workspace__observers16transcript__only(v_records)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_records);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$8 = 0;
      while (true) {
        const _ = _tmp$8;
        if (_ < _bind$4) {
          const item_41924 = _bind$5[_];
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_41924, "type");
          const _p$15 = "attributes";
          const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$9, _p$15);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$16, () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_41924, "target")])), () => {
            const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_41924, "target");
            const _p$17 = "[data-testid=\"source-editor\"]";
            return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "matches", [_p$17]);
          }), () => {
            const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_41924, "target"), "dataset"), "sourceDirty");
            const _p$17 = "false";
            const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$10, _p$17);
            return _p$18;
          }))) {
            const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_41924, "target"), "dataset");
            const _p$17 = "false";
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$10, "sourceRuntimeDirty", _p$17);
          }
          _tmp$8 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_schedule_editor_sync, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$7, [_p$14]);
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$15 = "app";
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$9, "getElementById", [_p$15]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("document"), "body"));
    const _tmp$11 = { _0: "childList", _1: true };
    const _tmp$12 = { _0: "subtree", _1: true };
    const _tmp$13 = { _0: "attributes", _1: true };
    const _p$16 = "data-source-dirty";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "observe", [_tmp$10, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, _tmp$13, { _0: "attributeFilter", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$16]) }], 4))]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_schedule_editor_sync, []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_source_editor_runtime.val = _p$2;
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1067(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$437 = _state$2;
        const _defer = _$42$defer_try$47$437._1;
        const _err = _$42$defer_try$47$437._0;
        const _bind$3 = _defer();
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._3;
        const v_parts = _State_2._2;
        const v_set_semantic_message = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            const _bind$4 = _defer$2();
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          let _err$2;
          _L$2: {
            _L$3: {
              const _tmp$3 = v_set_semantic_message.val;
              const _p$2 = `Language tools unavailable: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"))}`;
              const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [v_parts, _p$2, true]);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                const _err$3 = _bind$4;
                _err$2 = _err$3._0;
                break _L$3;
              }
              break _L$2;
            }
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS51319_2adefer__try_2f437(_err$2, _defer$2);
            continue _L;
          }
          const _bind$4 = _defer$2();
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge11null__value));
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5138State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1068(_state) {
  const _State_0 = _state;
  const v_context = _State_0._6;
  const v_action = _State_0._5;
  const v_parts = _State_0._4;
  const v_semantic_context = _State_0._3;
  const v_type_script_services = _State_0._2;
  const v_open_buffers = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_type_script_services.val, "get", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspaceId")]);
  let v_service;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_service = _ok._0;
  } else {
    return _bind$3;
  }
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_service);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "createOpenBufferTypeScriptService", []);
    let _tmp$2;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$2 = _ok._0;
    } else {
      return _bind$4;
    }
    v_service = _tmp$2;
    v_service;
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_type_script_services.val, "set", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspaceId"), v_service]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_open_buffers.val);
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const item_4550 = _bind$6[_];
      const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_4550, "0");
      const v_text = _M0FP36vectie14moondesk_2dweb6bridge3get(item_4550, "1");
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [v_key]);
      let group_4597;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        group_4597 = _ok._0;
      } else {
        return _bind$7;
      }
      const v_workspace = _M0FP36vectie14moondesk_2dweb6bridge3get(group_4597, "0");
      const v_path = _M0FP36vectie14moondesk_2dweb6bridge3get(group_4597, "1");
      const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_workspace, _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspaceId"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_service, "update", [v_path, v_text]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_service, "update", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value")]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "isConnected"));
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_p$3, () => {
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_semantic_context.val, [v_parts]);
    let _tmp$3;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$3 = _ok._0;
    } else {
      return _bind$9;
    }
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, "path"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"));
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$4);
  });
  let _tmp$3;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$3 = _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_tmp$3, () => {
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_semantic_context.val, [v_parts]);
    let _tmp$4;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _tmp$4 = _ok._0;
    } else {
      return _bind$10;
    }
    const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "workspaceId"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspaceId"));
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$4);
  });
  let _tmp$4;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$4 = _ok._0;
  } else {
    return _bind$9;
  }
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$4)) {
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge11null__value));
  }
  const _p$4 = "diagnostics";
  const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_action, _p$4);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_service, "diagnostics", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path")]);
    let _tmp$5;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _tmp$5 = _ok._0;
    } else {
      return _bind$10;
    }
    const _tmp$6 = { _0: "diagnostics", _1: _tmp$5 };
    const _p$6 = "TypeScript syntax · current file";
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "scope", _1: _p$6 }, { _0: "ok", _1: true }], 3))));
  }
  let v_locations;
  const _p$6 = "definition";
  const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_action, _p$6);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_service, "definitions", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "selectionStart")]);
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      v_locations = _ok._0;
    } else {
      return _bind$10;
    }
  } else {
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_service, "references", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "selectionStart")]);
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      v_locations = _ok._0;
    } else {
      return _bind$10;
    }
  }
  const _tmp$5 = { _0: "locations", _1: v_locations };
  const _p$8 = "TypeScript · open files";
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "scope", _1: _p$8 }, { _0: "ok", _1: true }], 3))));
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1069(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$482 = _state$2;
        const _defer = _$42$defer_try$47$482._1;
        const _err = _$42$defer_try$47$482._0;
        const _bind$3 = _defer();
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._5;
        const v_context = _State_2._4;
        const v_parts = _State_2._3;
        const v_set_semantic_message = _State_2._2;
        const v_semantic_context = _State_2._1;
        const _cont_param = _State_2._0;
        let _defer_result;
        if (_cont_param.$tag === 1) {
          const _Ok = _cont_param;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            const _bind$4 = _defer$2();
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _cont_param;
          const _failure = _Err._0;
          let _tmp$3;
          let _err$2;
          _L$2: {
            _L$3: {
              let _tmp$4;
              let _err$3;
              _L$4: {
                _L$5: {
                  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "isConnected"), () => {
                    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_semantic_context.val, [v_parts]);
                    let _tmp$5;
                    if (_bind$5.$tag === 1) {
                      const _ok = _bind$5;
                      _tmp$5 = _ok._0;
                    } else {
                      return _bind$5;
                    }
                    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$5, "workspaceId"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspaceId"));
                    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$2);
                  });
                  if (_bind$4.$tag === 1) {
                    const _ok = _bind$4;
                    _tmp$4 = _ok._0;
                  } else {
                    const _err$4 = _bind$4;
                    _err$3 = _err$4._0;
                    break _L$5;
                  }
                  break _L$4;
                }
                _tmp$2 = new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS56319_2adefer__try_2f482(_err$3, _defer$2);
                continue _L;
              }
              const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge9and__thenHRPC15error5Error(_tmp$4, () => {
                const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_semantic_context.val, [v_parts]);
                let _tmp$5;
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _tmp$5 = _ok._0;
                } else {
                  return _bind$5;
                }
                const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$5, "path"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"));
                return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$2);
              });
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _tmp$3 = _ok._0;
              } else {
                const _err$4 = _bind$4;
                _err$2 = _err$4._0;
                break _L$3;
              }
              break _L$2;
            }
            _tmp$2 = new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS56319_2adefer__try_2f482(_err$2, _defer$2);
            continue _L;
          }
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$3)) {
            let _err$3;
            _L$3: {
              _L$4: {
                const _tmp$4 = v_set_semantic_message.val;
                let _tmp$5;
                let _err$4;
                _L$5: {
                  _L$6: {
                    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"), () => _failure)]);
                    if (_bind$4.$tag === 1) {
                      const _ok = _bind$4;
                      _tmp$5 = _ok._0;
                    } else {
                      const _err$5 = _bind$4;
                      _err$4 = _err$5._0;
                      break _L$6;
                    }
                    break _L$5;
                  }
                  _tmp$2 = new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS56319_2adefer__try_2f482(_err$4, _defer$2);
                  continue _L;
                }
                const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$4, [v_parts, _tmp$5, true]);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  const _err$5 = _bind$4;
                  _err$3 = _err$5._0;
                  break _L$4;
                }
                break _L$3;
              }
              _tmp$2 = new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS56319_2adefer__try_2f482(_err$3, _defer$2);
              continue _L;
            }
          }
          const _bind$4 = _defer$2();
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge11null__value));
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5638State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1070(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_response = _State_0._5;
      const v_context = _State_0._4;
      const v_action = _State_0._3;
      const v_parts = _State_0._2;
      const v_semantic_context = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "isConnected"));
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_p$2, () => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_semantic_context.val, [v_parts]);
        let _tmp$3;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$3 = _ok._0;
        } else {
          return _bind$4;
        }
        const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, "available"));
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$3);
      });
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_tmp$3, () => {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_semantic_context.val, [v_parts]);
        let _tmp$4;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$4 = _ok._0;
        } else {
          return _bind$5;
        }
        const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "workspaceId"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspaceId"));
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$3);
      });
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_tmp$4, () => {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_semantic_context.val, [v_parts]);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$5, "path"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"));
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$3);
      });
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$5)) {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge11null__value));
      }
      const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_cont_param);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$3, () => {
        const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_cont_param);
        const _p$5 = "object";
        const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$4, _p$5);
        return _p$6;
      }))) {
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$4 = "Compiler response is unreadable";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$6, [_p$4]);
        let _tmp$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$7 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$7);
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$8));
      }
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_response, "ok"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Error"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "error"), "message"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "error")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "message")), () => {
          const _p$5 = `Compiler request failed (${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_response, "status"))})`;
          return _p$5;
        })]);
        let _tmp$6;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$6 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$6);
        let _tmp$7;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$7 = _ok._0;
        } else {
          return _bind$7;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$7));
      }
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "ok"), false);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$5, () => {
        const _p$6 = "diagnostics";
        const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_action, _p$6);
        return _p$7;
      }))) {
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "output"), () => {
          const _p$6 = "MoonBit navigation could not resolve this symbol";
          return _p$6;
        })]);
        let _tmp$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$7 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "slice", [0, 1000]);
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$6, [_tmp$8]);
        let _tmp$9;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$9 = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$9);
        let _tmp$10;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$10 = _ok._0;
        } else {
          return _bind$9;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$10));
      }
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._6;
      const _cont = _State_1._5;
      const v_context = _State_1._4;
      const v_action = _State_1._3;
      const v_parts = _State_1._2;
      const v_semantic_context = _State_1._1;
      const _cont_param = _State_1._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "json", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      const _p$2 = () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "catch", [_p$2]);
      let _tmp$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$5, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1070(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5688State__0(_cont_param$2, v_semantic_context, v_parts, v_action, v_context, _cont_param));
          let _bind$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _bind$7 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$7 === undefined) {
            return;
          } else {
            const _Some = _bind$7;
            const _payload = _Some;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$6 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$7 = _tmp$6;
      if (_tmp$7.$tag === 1) {
        const _Some = _tmp$7;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5688State__0(_payload, v_semantic_context, v_parts, v_action, v_context, _cont_param);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1071(_state) {
  const _State_0 = _state;
  const v_parts = _State_0._2;
  const v_render_compiler_diagnostics = _State_0._1;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_cont_param)) {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_render_compiler_diagnostics.val, [v_parts, _cont_param]);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1072(_state) {
  const _State_0 = _state;
  const v_parts = _State_0._4;
  const v_reveal_source_location = _State_0._3;
  const v_semantic_locations = _State_0._2;
  const v_set_semantic_message = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_cont_param);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
  }
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_semantic_locations.val, [_cont_param]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  const v_location = _M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$2, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
  const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_location);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
    const _tmp$3 = v_set_semantic_message.val;
    let _tmp$4;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "scope"))) {
      const _p$4 = "No definition found in the open files. Open the imported source file to include it.";
      _tmp$4 = _p$4;
    } else {
      const _p$4 = "MoonBit definition is unavailable inside this MoonBook.";
      _tmp$4 = _p$4;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [v_parts, _tmp$4, true]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
  }
  const _tmp$3 = v_set_semantic_message.val;
  const _p$4 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "scope"), () => {
    const _p$5 = "MoonBit";
    return _p$5;
  }))} definition: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "path"))}:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "line"))}`;
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [v_parts, _p$4]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_reveal_source_location.val, [v_parts, v_location]);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1073(_state) {
  const _State_0 = _state;
  const v_parts = _State_0._5;
  const v_semantic_locations = _State_0._4;
  const v_install_result_navigation = _State_0._3;
  const v_location_button = _State_0._2;
  const v_semantic_results = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_cont_param);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
  }
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_semantic_results.val, [v_parts]);
  let v_results;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    v_results = _ok._0;
  } else {
    return _bind$3;
  }
  const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_results]));
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_semantic_locations.val, [_cont_param]);
  let v_locations;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    v_locations = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_results, "replaceChildren", []);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
  const _p$4 = "p";
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$2, "createElement", [_p$4]);
  let v_summary;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    v_summary = _ok._0;
  } else {
    return _bind$6;
  }
  const _p$5 = "source-semantic-message";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_summary, "className", _p$5);
  const _p$6 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "scope"), () => {
    const _p$7 = "MoonBit";
    return _p$7;
  }))} references: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_locations, "length"))}`;
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_summary, "textContent", _p$6);
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_results, "append", [v_summary]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_locations, "slice", [0, 50]);
  let _tmp$3;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$3 = _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_tmp$3);
  const _bind$10 = _bind$9.len;
  const _bind$11 = _bind$9.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$10) {
      const item_33308 = _bind$11[_];
      const _tmp$5 = v_location_button.val;
      const _p$7 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_33308, "path"))}:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_33308, "line"))}:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_33308, "column"))}`;
      const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [item_33308, _p$7]);
      let _tmp$6;
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _tmp$6 = _ok._0;
      } else {
        return _bind$12;
      }
      const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_results, "append", [_tmp$6]);
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _ok._0;
      } else {
        return _bind$13;
      }
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_install_result_navigation.val, [v_parts, v_locations]);
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _ok._0;
  } else {
    return _bind$12;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initialize(bindings) {
  const v__k_e_y_w_o_r_d_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v__d_e_f_i_n_i_t_i_o_n__w_o_r_d_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v__m_a_x__h_i_g_h_l_i_g_h_t__c_h_a_r_a_c_t_e_r_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_installed = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_completion_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_completion_list_sequence = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_navigation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_rendered_highlights = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_position_memory = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_editor_identities = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_open_buffers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_type_script_services = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_type_script_module = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_remember_position = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_restore_position = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_is_type_script_buffer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_type_script_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_editor_parts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_escape_html = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_token_class = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_highlighted_html = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_structural_diagnostic = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_sync_editor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_outline_cache = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_sync_code_outline = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_select_code_outline = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_word_range = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_completion_candidates = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_close_completions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_accept_completion = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_show_completions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_move_completion = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_reveal_local_definition = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_semantic_context = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_source_position = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_semantic_results = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_set_semantic_message = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_set_semantic_busy = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_semantic_request = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_diagnostic_location = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_location_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_render_compiler_diagnostics = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_result_navigation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_semantic_locations = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_navigation_snapshot = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_navigation_message = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_sync_navigation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_navigate_action = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_reveal_source_location = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_apply_pending_reveal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_run_compiler_diagnostics = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_run_definition_lookup = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_run_references_lookup = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_install_source_editor_runtime = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_parts) => {
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$3, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled")))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_context = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [v_parts]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_position_memory.val, "save", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspaceId"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"), _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_navigation_snapshot.val, [v_parts])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_remember_position.val = _p$2;
  const _p$3 = (v_parts) => {
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_context = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [v_parts]);
    const _p$4 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspaceId"))}\u0000${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"))}`;
    const v_identity = _p$4;
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(v_editor_identities.val, "get", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor")]), v_identity);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_editor_identities.val, "set", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), v_identity]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_navigation.val, "pending"))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_position = _M0FP36vectie14moondesk_2dweb6bridge4call(v_position_memory.val, "read", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspaceId"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value")]);
    const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_position);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "setSelectionRange", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_position, "start"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_position, "end"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_position, "direction")]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "scrollTop", _M0FP36vectie14moondesk_2dweb6bridge3get(v_position, "scrollTop"));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "scrollLeft", _M0FP36vectie14moondesk_2dweb6bridge3get(v_position, "scrollLeft"));
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_restore_position.val = _p$3;
  const _p$4 = (v_parts) => {
    const _p$5 = "JavaScript";
    const _p$6 = "TypeScript";
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$5, _p$6]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "language")]), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$7 = "\\.[cm]?[jt]sx?$";
      const _p$8 = "";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$7, _p$8]), "test", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [v_parts]), "path")]);
    });
  };
  v_is_type_script_buffer.val = _p$4;
  const _p$5 = (v_parts, v_action) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_semantic_context.val, [v_parts]);
    let v_context;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_context = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_set_semantic_busy.val, [v_parts, true]);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$2 = v_set_semantic_message.val;
    const _p$6 = "Loading JavaScript / TypeScript language tools…";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [v_parts, _p$6]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _ok._0;
    } else {
      return _bind$5;
    }
    const _defer = () => {
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_set_semantic_busy.val, [v_parts, false]);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
      return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
    };
    let _err;
    _L: {
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        v_type_script_module.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_type_script_module.val, () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./source-typescript-service.js"), []));
        v_type_script_module.val;
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(v_type_script_module.val, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$8 = _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1068(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5188State__0(_cont_param, v_open_buffers, v_type_script_services, v_semantic_context, v_parts, v_action, v_context));
            let _bind$9;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _bind$9 = _ok._0;
            } else {
              const _err$3 = _bind$8;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$9 === undefined) {
              return;
            } else {
              const _Some = _bind$9;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err$2);
        }, _err_cont$2);
        let _tmp$3;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$3 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1068(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5188State__0(_payload, v_open_buffers, v_type_script_services, v_semantic_context, v_parts, v_action, v_context));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$7 = _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1067(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5138State__2(_cont_param, v_set_semantic_message, v_parts, _defer));
          let _tmp$3;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$3 = _ok._0;
          } else {
            const _err$3 = _bind$7;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$4 = _tmp$3;
          if (_tmp$4.$tag === 1) {
            const _Some = _tmp$4;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$7 = _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1067(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS51319_2adefer__try_2f437(_cont_param, _defer));
          let _tmp$3;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$3 = _ok._0;
          } else {
            const _err$3 = _bind$7;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$4 = _tmp$3;
          if (_tmp$4.$tag === 1) {
            const _Some = _tmp$4;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$7;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _bind$7 = _ok._0;
      } else {
        const _err$2 = _bind$6;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$7 === undefined) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$7;
        const _payload = _Some;
        return _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1067(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5138State__2(_payload, v_set_semantic_message, v_parts, _defer));
      }
    }
    return _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1067(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS51319_2adefer__try_2f437(_err, _defer));
  });
  v_type_script_request.val = _p$5;
  const _p$6 = (v_element) => {
    let v_surface;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("Element"), "prototype"), "isPrototypeOf", [v_element]))) {
      const _p$7 = ".source-editor";
      v_surface = _M0FP36vectie14moondesk_2dweb6bridge4call(v_element, "closest", [_p$7]);
    } else {
      v_surface = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_surface]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    const _p$8 = "[data-testid=\"source-editor-input\"]";
    const v_editor = _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "querySelector", [_p$8]);
    const _p$9 = "[data-testid=\"source-highlight\"] code";
    const v_highlight = _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "querySelector", [_p$9]);
    const _p$10 = "[data-testid=\"source-completions\"]";
    const v_completions = _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "querySelector", [_p$10]);
    const _p$11 = "[data-testid=\"source-local-diagnostics\"]";
    const v_diagnostics = _M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "querySelector", [_p$11]);
    const _p$12 = "[data-testid=\"source-language\"]";
    const v_language = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_surface, "querySelector", [_p$12]), "textContent"), () => {
      const _p$13 = "Plain text";
      return _p$13;
    });
    const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [v_editor]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$13, () => {
      const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_highlight]));
      return _p$14;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "surface", _1: v_surface }, { _0: "editor", _1: v_editor }, { _0: "highlight", _1: v_highlight }, { _0: "completions", _1: v_completions }, { _0: "diagnostics", _1: v_diagnostics }, { _0: "language", _1: v_language }], 6));
  };
  v_editor_parts.val = _p$6;
  const _p$7 = (v_value) => {
    const _p$8 = "&";
    const _p$9 = "&amp;";
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "replaceAll", [_p$8, _p$9]);
    const _p$10 = "<";
    const _p$11 = "&lt;";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "replaceAll", [_p$10, _p$11]);
    const _p$12 = ">";
    const _p$13 = "&gt;";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "replaceAll", [_p$12, _p$13]);
  };
  v_escape_html.val = _p$7;
  const _p$8 = (v_kind, v_value, v_keywords) => {
    const _p$9 = "word";
    const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$9);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$10, () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_keywords, "has", [v_value])))) {
      const _p$11 = "keyword";
      return _p$11;
    }
    const _p$11 = "word";
    const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_kind, _p$11);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$12, () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$13 = "^[A-Z]";
      const _p$14 = "";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$13, _p$14]), "test", [v_value]);
    }))) {
      const _p$13 = "type";
      return _p$13;
    }
    return v_kind;
  };
  v_token_class.val = _p$8;
  const _p$9 = (v_value, v_language) => {
    const v_keywords = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v__k_e_y_w_o_r_d_s.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_language)), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]))]);
    const _p$10 = "";
    let v_output = _p$10;
    let v_index = 0;
    while (true) {
      const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index, _M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
        const v_rest = _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "slice", [v_index]);
        let _tmp$2;
        const _p$12 = "Python";
        const _p$13 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_language, _p$12);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$13, () => {
          const _p$14 = "Shell";
          const _p$15 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_language, _p$14);
          return _p$15;
        }))) {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$14 = "^#[^\\n]*";
          const _p$15 = "";
          _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$14, _p$15]);
        } else {
          const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$14 = "^(?:\\/\\/|#\\|)[^\\n]*";
          const _p$15 = "";
          _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$14, _p$15]);
        }
        const v_comment = _M0FP36vectie14moondesk_2dweb6bridge4call(v_rest, "match", [_tmp$2]);
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$14 = "^\\/\\*[\\s\\S]*?\\*\\/";
        const _p$15 = "";
        const v_block_comment = _M0FP36vectie14moondesk_2dweb6bridge4call(v_rest, "match", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$14, _p$15])]);
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$16 = "^(?:\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'|`(?:\\\\.|[^`\\\\])*`)";
        const _p$17 = "";
        const v_string = _M0FP36vectie14moondesk_2dweb6bridge4call(v_rest, "match", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$16, _p$17])]);
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$18 = "^\\b(?:0x[\\da-f]+|\\d+(?:\\.\\d+)?)\\b";
        const _p$19 = "i";
        const v_number = _M0FP36vectie14moondesk_2dweb6bridge4call(v_rest, "match", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$18, _p$19])]);
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$20 = "^[A-Za-z_$][\\w$]*";
        const _p$21 = "";
        const v_word = _M0FP36vectie14moondesk_2dweb6bridge4call(v_rest, "match", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$20, _p$21])]);
        const v_token = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_comment, () => v_block_comment), () => v_string), () => v_number), () => v_word);
        const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_token);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$22)) {
          v_output = _M0FP36vectie14moondesk_2dweb6bridge3add(v_output, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_escape_html.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_value, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index))]));
          v_output;
          v_index = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1);
          v_index;
          continue;
        }
        let v_kind;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_comment, () => v_block_comment))) {
          const _p$23 = "comment";
          v_kind = _p$23;
        } else {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_string)) {
            const _p$23 = "string";
            v_kind = _p$23;
          } else {
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_number)) {
              const _p$23 = "number";
              v_kind = _p$23;
            } else {
              const _p$23 = "word";
              v_kind = _p$23;
            }
          }
        }
        const v_css = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_token_class.val, [v_kind, _M0FP36vectie14moondesk_2dweb6bridge3get(v_token, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), v_keywords]);
        const _tmp$7 = v_output;
        let _tmp$8;
        const _p$23 = "word";
        const _p$24 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_css, _p$23);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$24)) {
          _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_escape_html.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_token, _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
        } else {
          const _p$25 = `<span class=\"source-token-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_css)}\">${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_escape_html.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_token, _M0FP36vectie14moondesk_2dweb6bridge4text(0))]))}</span>`;
          _tmp$8 = _p$25;
        }
        v_output = _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$7, _tmp$8);
        v_output;
        v_index = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_token, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "length"));
        v_index;
        continue;
      } else {
        break;
      }
    }
    const _tmp$2 = v_output;
    let _tmp$3;
    const _p$11 = "\n";
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "endsWith", [_p$11]))) {
      const _p$12 = " ";
      _tmp$3 = _p$12;
    } else {
      const _p$12 = "";
      _tmp$3 = _p$12;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$2, _tmp$3);
  };
  v_highlighted_html.val = _p$9;
  const _p$10 = (v_value, v_language) => {
    const v_open = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$11 = "JSON";
    const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_language, _p$11);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$12, () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "trim", [])))) {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [v_value]);
        return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
      });
      if (_bind$3.$tag === 1) {
        const _Ok = _bind$3;
        const _x = _Ok._0;
        if (_x.$tag === 1) {
          const _Some = _x;
          const _result = _Some._0;
          return _result;
        }
      } else {
        const _Err = _bind$3;
        const _failure = _Err._0;
        const _p$13 = `JSON · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"), () => _failure)]))}`;
        return _p$13;
      }
    }
    const _p$13 = "(";
    const _tmp$2 = { _0: ")", _1: _p$13 };
    const _p$14 = "[";
    const _tmp$3 = { _0: "]", _1: _p$14 };
    const _p$15 = "{";
    const v_pairs = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, { _0: "}", _1: _p$15 }], 3));
    const v_stack = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    const _p$16 = "";
    let v_quote = _p$16;
    let v_escaped = false;
    let v_line = 1;
    let v_column = 0;
    const v_index = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    while (true) {
      const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$17)) {
        const v_char = _M0FP36vectie14moondesk_2dweb6bridge3get(v_value, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val));
        v_column = _M0FP36vectie14moondesk_2dweb6bridge3add(v_column, 1);
        v_column;
        const _p$18 = "\n";
        const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$18);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
          v_line = _M0FP36vectie14moondesk_2dweb6bridge3add(v_line, 1);
          v_line;
          v_column = 0;
          v_column;
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_quote)) {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_escaped)) {
            v_escaped = false;
            v_escaped;
          } else {
            const _p$20 = "\\";
            const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$20);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$21)) {
              v_escaped = true;
              v_escaped;
            } else {
              const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, v_quote);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$22)) {
                const _p$23 = "";
                v_quote = _p$23;
                v_quote;
              }
            }
          }
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
          continue;
        }
        const _p$20 = "\"";
        const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$20);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$21, () => {
          const _p$22 = "'";
          const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$22);
          return _p$23;
        }), () => {
          const _p$22 = "`";
          const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$22);
          return _p$23;
        }))) {
          v_quote = v_char;
          v_quote;
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
          continue;
        }
        const _p$22 = "/";
        const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$22);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$23, () => {
          const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_value, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1)));
          const _p$24 = "/";
          const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$24);
          return _p$25;
        }))) {
          const _p$24 = "\n";
          const v_end = _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "indexOf", [_p$24, v_index.val]);
          const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_end, 0, "<");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
            break;
          }
          const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_end) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
          v_index.val = _p$26;
          v_index.val;
          v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
          v_index.val;
          continue;
        }
        const _p$24 = "(";
        const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$24);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$25, () => {
          const _p$26 = "[";
          const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$26);
          return _p$27;
        }), () => {
          const _p$26 = "{";
          const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_char, _p$26);
          return _p$27;
        }))) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_stack, "push", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "char", _1: v_char }, { _0: "line", _1: v_line }, { _0: "column", _1: v_column }], 3))]);
        } else {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pairs, _M0FP36vectie14moondesk_2dweb6bridge4text(v_char)))) {
            const v_open$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_stack, "pop", []);
            const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_open$2);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$26, () => {
              const _p$27 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_open$2, "char"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_pairs, _M0FP36vectie14moondesk_2dweb6bridge4text(v_char)));
              return _p$27;
            }))) {
              const _p$27 = `Line ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_line)}, col ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_column)} · unmatched ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_char)}`;
              return _p$27;
            }
          }
        }
        v_index.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, 1);
        v_index.val;
        continue;
      } else {
        break;
      }
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_quote)) {
      const _p$17 = `Line ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_line)}, col ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_column)} · unterminated string`;
      return _p$17;
    }
    v_open.val = _M0FP36vectie14moondesk_2dweb6bridge4call(v_stack, "pop", []);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_open.val)) {
      const _p$17 = `Line ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_open.val, "line"))}, col ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_open.val, "column"))} · unmatched ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_open.val, "char"))}`;
      return _p$17;
    } else {
      const _p$17 = "";
      return _p$17;
    }
  };
  v_structural_diagnostic.val = _p$10;
  const _p$11 = (v_element) => {
    const v_parts = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_element]);
    const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_restore_position.val, [v_parts]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
    const _p$13 = "[data-testid=\"moonstem-preview\"]";
    const v_preview = _M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$2, "querySelector", [_p$13]);
    const v_identity = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "dataset"), "workspaceId"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "dataset"), "sourcePath")])]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_preview, () => {
      const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"));
      return _p$14;
    }), () => {
      const _p$14 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preview, "dataset"), "restored"), v_identity);
      return _p$14;
    }))) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preview, "dataset"), "restored", v_identity);
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "load:./moonstem-preview-runtime.js"), []);
      const _p$14 = (v_module) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_module, "restoreMoonStemPreview", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface")]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "then", [_p$14]);
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_is_type_script_buffer.val, [v_parts]))) {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_open_buffers.val, "set", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [v_parts]), "workspaceId"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [v_parts]), "path")])]), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value")]);
    }
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "classList");
    const _p$14 = "is-semantic-loading";
    const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_tmp$3, "contains", [_p$14]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15)) {
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_set_semantic_busy.val, [v_parts, false]);
    }
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"), "length"), v__m_a_x__h_i_g_h_l_i_g_h_t__c_h_a_r_a_c_t_e_r_s.val, ">");
    const v_large = _p$16;
    let v_signature;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"))) {
      const _p$17 = "unavailable";
      v_signature = _p$17;
    } else {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_large)) {
        const _p$17 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "language"))}\u0000large`;
        v_signature = _p$17;
      } else {
        const _p$17 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "language"))}\u0000${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"))}`;
        v_signature = _p$17;
      }
    }
    const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(v_rendered_highlights.val, "get", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "highlight")]), v_signature);
    const v_changed = _p$17;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_changed)) {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_large)) {
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "highlight"), "replaceChildren", []);
      } else {
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "highlight"), "innerHTML", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_highlighted_html.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "language")]));
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_rendered_highlights.val, "set", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "highlight"), v_signature]);
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "highlight"), "parentElement"), "scrollTop", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "scrollTop"));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "highlight"), "parentElement"), "scrollLeft", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "scrollLeft"));
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "classList");
    const _p$18 = "is-highlight-ready";
    const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_large);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "toggle", [_p$18, _p$19]);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_changed, () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "diagnostics")])))) {
      let v_problem;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_large)) {
        const _p$20 = "";
        v_problem = _p$20;
      } else {
        v_problem = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_structural_diagnostic.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "language")]);
      }
      let v_message;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled"))) {
        const _p$20 = "";
        v_message = _p$20;
      } else {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_large)) {
          const _p$20 = "Local highlighting and diagnostics paused for this large file";
          v_message = _p$20;
        } else {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_problem)) {
            const _p$20 = `Local diagnostics: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_problem)}`;
            v_message = _p$20;
          } else {
            const _p$20 = "Local diagnostics: no structural issues";
            v_message = _p$20;
          }
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setUiText"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "diagnostics"), v_message]);
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "diagnostics"), "classList");
      const _p$20 = "has-problem";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "toggle", [_p$20, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Boolean"), [v_problem])]);
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_navigation.val, [v_parts]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_code_outline.val, [v_parts]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncJsonExplorer"), [v_parts]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncJsonComparison"), [v_parts]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncMarkdownLinks"), [v_parts]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncTableDerive"), [v_parts]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncTableDeduplicate"), [v_parts]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "syncTableReshape"), [v_parts]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_apply_pending_reveal.val, [v_parts]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_sync_editor.val = _p$11;
  _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js19sync__code__outline(bindings, v_sync_code_outline, v_semantic_context, v_outline_cache);
  _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js21select__code__outline(v_select_code_outline, v_outline_cache, v_semantic_context, v_sync_code_outline, v_reveal_source_location);
  const _p$12 = (v_editor) => {
    const v_before = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "value"), "slice", [0, _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart")]);
    const v_after = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "value"), "slice", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart")]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$13 = "[A-Za-z_$][\\w$]*$";
    const _p$14 = "";
    const v_prefix = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_before, "match", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$13, _p$14])]), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), () => {
      const _p$15 = "";
      return _p$15;
    });
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$15 = "^[\\w$]*";
    const _p$16 = "";
    const v_suffix = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_after, "match", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$15, _p$16])]), _M0FP36vectie14moondesk_2dweb6bridge4text(0)), () => {
      const _p$17 = "";
      return _p$17;
    });
    const _p$17 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_prefix, "length"));
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "start", _1: _p$17 }, { _0: "end", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_suffix, "length")) }, { _0: "word", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_prefix, v_suffix) }, { _0: "prefix", _1: v_prefix }], 4));
  };
  v_word_range.val = _p$12;
  const _p$13 = (v_parts) => {
    const v_range = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_word_range.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor")]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$14 = "[A-Za-z_$][\\w$]*";
    const _p$15 = "g";
    const v_identifiers = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "match", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$14, _p$15])]), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), [_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v__k_e_y_w_o_r_d_s.val, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "language"))), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]))]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_identifiers])]))])])]));
    const _p$16 = (v_word) => {
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_word, _M0FP36vectie14moondesk_2dweb6bridge3get(v_range, "word"));
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$17, () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_word, "startsWith", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_range, "prefix")]));
    };
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "filter", [_p$16]);
    const _p$17 = (v_left, v_right) => {
      const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_left, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_right, "length"));
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$18, () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_left, "localeCompare", [v_right]));
    };
    const v_words = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "sort", [_p$17]), "slice", [0, 8]);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "range", _1: v_range }, { _0: "words", _1: v_words }], 2));
  };
  v_completion_candidates.val = _p$13;
  const _p$14 = () => {
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLTextAreaElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "parts"), "editor")]))) {
      const v_editor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_editor.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "parts"), "editor");
      const _tmp$2 = v_editor.val;
      const _p$15 = "aria-controls";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "removeAttribute", [_p$15]);
      const _tmp$3 = v_editor.val;
      const _p$16 = "aria-activedescendant";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "removeAttribute", [_p$16]);
      const _tmp$4 = v_editor.val;
      const _p$17 = "aria-expanded";
      const _p$18 = "false";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "setAttribute", [_p$17, _p$18]);
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "parts"), "completions")]))) {
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "parts"), "completions"), "replaceChildren", []);
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "parts"), "completions"), "classList");
      const _p$15 = "is-open";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "remove", [_p$15]);
    }
    v_completion_state.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    v_completion_state.val;
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_close_completions.val = _p$14;
  const _p$15 = (v_index) => {
    const v_state = v_completion_state.val;
    const v_word = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "words"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index));
    const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_state);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$16, () => {
      const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_word);
      return _p$17;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "parts"), "editor");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "range"), "start");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "range"), "end");
    const _p$17 = "end";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "setRangeText", [v_word, _tmp$3, _tmp$4, _p$17]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "parts"), "editor");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Event");
    const _p$18 = "input";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "dispatchEvent", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$18, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bubbles", _1: true }], 1))])]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "parts"), "editor"), "focus", []);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_close_completions.val, []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_accept_completion.val = _p$15;
  const _p$16 = (v_element) => {
    const v_parts = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_element]);
    const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$17, () => {
      const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "completions")]));
      return _p$18;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const group_16238 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_completion_candidates.val, [v_parts]);
    const v_range = _M0FP36vectie14moondesk_2dweb6bridge3get(group_16238, "range");
    const v_words = _M0FP36vectie14moondesk_2dweb6bridge3get(group_16238, "words");
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_close_completions.val, []);
    const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_words, "length"), 0);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "diagnostics")]))) {
        const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "diagnostics");
        const _p$19 = "Local completion: no matches";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "textContent", _p$19);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    v_completion_state.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "parts", _1: v_parts }, { _0: "range", _1: v_range }, { _0: "words", _1: v_words }, { _0: "selected", _1: 0 }], 4));
    v_completion_state.val;
    const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "completions"), "id"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "completions");
      v_completion_list_sequence.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_completion_list_sequence.val, 1);
      const _p$20 = `source-completions-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_completion_list_sequence.val)}`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "id", _p$20);
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "completions");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    const _p$20 = (v_word, v_index) => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
      const _p$21 = "button";
      const v_button = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "createElement", [_p$21]);
      const _p$22 = "button";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "type", _p$22);
      const _p$23 = "option";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "role", _p$23);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "textContent", v_word);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "dataset"), "completionIndex", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [v_index]));
      const _p$24 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "completions"), "id"))}-option-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "id", _p$24);
      const _p$25 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "tabIndex", _p$25);
      const _p$26 = "aria-selected";
      let _tmp$5;
      const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_index, 0);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$27)) {
        const _p$28 = "true";
        _tmp$5 = _p$28;
      } else {
        const _p$28 = "false";
        _tmp$5 = _p$28;
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "setAttribute", [_p$26, _tmp$5]);
      let _tmp$6;
      const _p$28 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_index, 0);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$28)) {
        const _p$29 = "is-selected";
        _tmp$6 = _p$29;
      } else {
        const _p$29 = "";
        _tmp$6 = _p$29;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "className", _tmp$6);
      return v_button;
    };
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "replaceChildren", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(v_words, "map", [_p$20])])]));
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "completions"), "classList");
    const _p$21 = "is-open";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "add", [_p$21]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor");
    const _p$22 = "aria-autocomplete";
    const _p$23 = "list";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "setAttribute", [_p$22, _p$23]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor");
    const _p$24 = "aria-controls";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "setAttribute", [_p$24, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "completions"), "id")]);
    const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor");
    const _p$25 = "aria-expanded";
    const _p$26 = "true";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "setAttribute", [_p$25, _p$26]);
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor");
    const _p$27 = "aria-activedescendant";
    const _p$28 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "completions"), "id"))}-option-0`;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$8, "setAttribute", [_p$27, _p$28]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_show_completions.val = _p$16;
  const _p$17 = (v_direction) => {
    const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_completion_state.val);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
      return false;
    }
    const _tmp$2 = v_completion_state.val;
    const _p$19 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "selected"), v_direction), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "words"), "length"))), _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "words"), "length")));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$2, "selected", _p$19);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "parts"), "completions"), "children")])])), "entries", []));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const item_17631 = _bind$5[_];
        const v_index = _M0FP36vectie14moondesk_2dweb6bridge3get(item_17631, "0");
        const v_button = _M0FP36vectie14moondesk_2dweb6bridge3get(item_17631, "1");
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "classList");
        const _p$20 = "is-selected";
        const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_index, _M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "selected"));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "toggle", [_p$20, _p$21]);
        const _p$22 = "aria-selected";
        let _tmp$5;
        const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_index, _M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "selected"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
          const _p$24 = "true";
          _tmp$5 = _p$24;
        } else {
          const _p$24 = "false";
          _tmp$5 = _p$24;
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "setAttribute", [_p$22, _tmp$5]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "parts"), "editor");
    const _p$20 = "aria-activedescendant";
    const _p$21 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "parts"), "completions"), "id"))}-option-${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_completion_state.val, "selected"))}`;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "setAttribute", [_p$20, _p$21]);
    return true;
  };
  v_move_completion.val = _p$17;
  const _p$18 = (v_element) => {
    const v_parts = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_editor_parts.val, [v_element]);
    const _p$19 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
      return false;
    }
    const group_18192 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_word_range.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor")]);
    const v_word = _M0FP36vectie14moondesk_2dweb6bridge3get(group_18192, "word");
    const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_word);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$20)) {
      return false;
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value");
    const _p$21 = "\n";
    const v_lines = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "split", [_p$21]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$22 = "[.*+?^${}()|[\\]\\\\]";
    const _p$23 = "g";
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$22, _p$23]);
    const _p$24 = "\\$&";
    const v_escaped = _M0FP36vectie14moondesk_2dweb6bridge4call(v_word, "replace", [_tmp$4, _p$24]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v__d_e_f_i_n_i_t_i_o_n__w_o_r_d_s.val])]));
    const _p$25 = "|";
    const _p$26 = `\\b(?:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "join", [_p$25]))})\\s+${_M0FP36vectie14moondesk_2dweb6bridge4text(v_escaped)}\\b`;
    const v_pattern = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$26]);
    let v_offset = 0;
    let v_line_index = 0;
    while (true) {
      const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_line_index, _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length"), "<");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$27)) {
        const v_line = _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(v_line_index));
        const v_match = _M0FP36vectie14moondesk_2dweb6bridge4call(v_pattern, "exec", [v_line]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_match)) {
          const v_start = _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(v_offset, _M0FP36vectie14moondesk_2dweb6bridge3get(v_match, "index")), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_match, _M0FP36vectie14moondesk_2dweb6bridge4text(0)), "lastIndexOf", [v_word]));
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reveal_source_location.val, [v_parts, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [v_parts]), "path") }, { _0: "start", _1: v_start }, { _0: "end", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_start, _M0FP36vectie14moondesk_2dweb6bridge3get(v_word, "length")) }, { _0: "line", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(v_line_index, 1) }, { _0: "column", _1: 1 }], 5))]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "diagnostics")]))) {
            const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "diagnostics");
            const _p$28 = `Local definition: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_word)}`;
            _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$7, "textContent", _p$28);
          }
          return true;
        }
        v_offset = _M0FP36vectie14moondesk_2dweb6bridge3add(v_offset, _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_line, "length"), 1));
        v_offset;
        v_line_index = _M0FP36vectie14moondesk_2dweb6bridge3add(v_line_index, 1);
        v_line_index;
        continue;
      } else {
        break;
      }
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "diagnostics")]))) {
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "diagnostics");
      const _p$27 = `Local definition not found for ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_word)}`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$7, "textContent", _p$27);
    }
    return false;
  };
  v_reveal_local_definition.val = _p$18;
  const _p$19 = (v_parts) => {
    const v_workspace_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    v_workspace_id.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "dataset"), "workspaceId"), () => {
      const _p$20 = "";
      return _p$20;
    });
    const v_path = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "dataset"), "sourcePath"), () => {
      const _p$20 = "";
      return _p$20;
    });
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "dataset"), "sourceDirty");
    const _p$20 = "true";
    const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$20);
    const v_dirty = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$21, () => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "dataset"), "sourceRuntimeDirty");
      const _p$22 = "true";
      const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$22);
      return _p$23;
    });
    const _tmp$3 = { _0: "workspaceId", _1: v_workspace_id.val };
    const _tmp$4 = { _0: "path", _1: v_path };
    const _tmp$5 = { _0: "dirty", _1: v_dirty };
    const _tmp$6 = v_workspace_id.val;
    const _p$22 = "";
    const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$6, _p$22);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, { _0: "available", _1: _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$23, () => {
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "language");
      const _p$24 = "MoonBit";
      const _p$25 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$7, _p$24);
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$25, () => {
        const _p$26 = ".mbt";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(v_path, "endsWith", [_p$26]);
      }), () => {
        const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_dirty);
        return _p$26;
      }), () => {
        const _p$26 = "JavaScript";
        const _p$27 = "TypeScript";
        return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$26, _p$27]), "includes", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "language")]), () => {
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
          const _p$28 = "\\.[cm]?[jt]sx?$";
          const _p$29 = "";
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$8, [_p$28, _p$29]), "test", [v_path]);
        });
      });
    }) }], 4));
  };
  v_semantic_context.val = _p$19;
  const _p$20 = (v_editor) => {
    const v_before = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "value"), "slice", [0, _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "selectionStart")]);
    const _p$21 = "\n";
    const v_lines = _M0FP36vectie14moondesk_2dweb6bridge4call(v_before, "split", [_p$21]);
    const _tmp$2 = { _0: "line", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length") };
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "column", _1: _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$22)), "length"), 1) }], 2));
  };
  v_source_position.val = _p$20;
  const _p$21 = (v_parts) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
    const _p$22 = "[data-testid=\"source-semantic-results\"]";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$22]);
  };
  v_semantic_results.val = _p$21;
  const _p$22 = (v_parts, v_message, arg_2) => {
    const v_problem = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => false);
    const v_results = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_results.val, [v_parts]);
    const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_results]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$23)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_results, "replaceChildren", []);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$24 = "p";
    const v_text = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "createElement", [_p$24]);
    let _tmp$3;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_problem)) {
      const _p$25 = "source-semantic-message has-problem";
      _tmp$3 = _p$25;
    } else {
      const _p$25 = "source-semantic-message";
      _tmp$3 = _p$25;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_text, "className", _tmp$3);
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_text, "textContent", v_message);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_results, "append", [v_text]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_set_semantic_message.val = _p$22;
  const _p$23 = (v_parts, v_busy) => {
    const v_available = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface"), "classList");
    const _p$24 = "is-semantic-loading";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "toggle", [_p$24, v_busy]);
    v_available.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [v_parts]), "available");
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "surface");
    const _p$25 = "[data-action=\"source-compiler-check\"], [data-action=\"source-go-definition\"], [data-action=\"source-find-references\"]";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "querySelectorAll", [_p$25]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$4) {
        const item_20533 = _bind$5[_];
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLButtonElement"), "prototype"), "isPrototypeOf", [item_20533]))) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(item_20533, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(v_busy, () => {
            const _p$26 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_available.val);
            return _p$26;
          }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled")));
          const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_20533, "dataset"), "action");
          const _p$26 = "source-compiler-check";
          const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$26);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$27)) {
            const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "setUiText");
            let _tmp$7;
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_is_type_script_buffer.val, [v_parts]))) {
              const _p$28 = "Check file syntax";
              _tmp$7 = _p$28;
            } else {
              const _p$28 = "Check workspace";
              _tmp$7 = _p$28;
            }
            _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [item_20533, _tmp$7]);
          }
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_set_semantic_busy.val = _p$23;
  const _p$24 = (v_parts, v_action) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_is_type_script_buffer.val, [v_parts]);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$2)) {
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_type_script_request.val, [v_parts, v_action]);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
    }
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_semantic_context.val, [v_parts]);
    let v_context;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      v_context = _ok._0;
    } else {
      return _bind$4;
    }
    const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "available"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$25)) {
      const _tmp$3 = v_set_semantic_message.val;
      const _p$26 = "Save the MoonBit file before running compiler semantics.";
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [v_parts, _p$26, true]);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge11null__value));
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_word_range.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor")]);
    let v_range;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      v_range = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_source_position.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor")]);
    let v_position;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      v_position = _ok._0;
    } else {
      return _bind$6;
    }
    const v_body = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "action", _1: v_action }, { _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path") }, { _0: "line", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_position, "line") }, { _0: "column", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_position, "column") }], 4));
    const _p$26 = "diagnostics";
    const _p$27 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_action, _p$26);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$27)) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_body, "symbol", _M0FP36vectie14moondesk_2dweb6bridge3get(v_range, "word"));
    }
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_set_semantic_busy.val, [v_parts, true]);
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    const _tmp$3 = v_set_semantic_message.val;
    let _tmp$4;
    const _p$28 = "diagnostics";
    const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_action, _p$28);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$29)) {
      const _p$30 = "Running moon check…";
      _tmp$4 = _p$30;
    } else {
      const _p$30 = `Running moon ide for ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_range, "word"), () => {
        const _p$31 = "selection";
        return _p$31;
      }))}…`;
      _tmp$4 = _p$30;
    }
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$3, [v_parts, _tmp$4]);
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _ok._0;
    } else {
      return _bind$8;
    }
    const _defer = () => {
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_set_semantic_busy.val, [v_parts, false]);
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _ok._0;
      } else {
        return _bind$9;
      }
      return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
    };
    let _err;
    _L: {
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("fetch");
        const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("encodeURIComponent"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "workspaceId")]);
        let _tmp$6;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$6 = _ok._0;
        } else {
          return _bind$10;
        }
        const _p$30 = `/api/workspaces/${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$6)}/source/semantics`;
        const _p$31 = "POST";
        const _tmp$7 = { _0: "method", _1: _p$31 };
        const _p$32 = "application/json";
        const _tmp$8 = { _0: "headers", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "content-type", _1: _p$32 }], 1)) };
        const _bind$11 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_body]);
        let _tmp$9;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$9 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$5, [_p$30, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, { _0: "body", _1: _tmp$9 }], 3))]);
        let _tmp$10;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$10 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$10, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1070(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5688State__1(_cont_param, v_semantic_context, v_parts, v_action, v_context, _cont$2, _err_cont$2));
            let _bind$15;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _bind$15 = _ok._0;
            } else {
              const _err$3 = _bind$14;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$15 === undefined) {
              return;
            } else {
              const _Some = _bind$15;
              const _payload = _Some;
              _cont$2(_payload);
              return;
            }
          }
          _err_cont$2(_err$2);
        }, _err_cont$2);
        let _tmp$11;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$11 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          return _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1070(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5688State__1(_payload, v_semantic_context, v_parts, v_action, v_context, _cont$2, _err_cont$2));
        } else {
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
        }
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$10 = _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1069(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5638State__2(_cont_param, v_semantic_context, v_set_semantic_message, v_parts, v_context, _defer));
          let _tmp$5;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$5 = _ok._0;
          } else {
            const _err$3 = _bind$10;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$10 = _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1069(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS56319_2adefer__try_2f482(_cont_param, _defer));
          let _tmp$5;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$5 = _ok._0;
          } else {
            const _err$3 = _bind$10;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$10;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _bind$10 = _ok._0;
      } else {
        const _err$2 = _bind$9;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$10 === undefined) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$10;
        const _payload = _Some;
        return _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1069(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS5638State__2(_payload, v_semantic_context, v_set_semantic_message, v_parts, v_context, _defer));
      }
    }
    return _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1069(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS56319_2adefer__try_2f482(_err, _defer));
  });
  v_semantic_request.val = _p$24;
  const _p$25 = (v_diagnostic) => {
    const v_match = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_diagnostic, "loc"), () => {
      const _p$26 = "";
      return _p$26;
    })]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
    const _p$26 = "^(\\d+):(\\d+)";
    const _p$27 = "";
    v_match.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "match", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$26, _p$27])]);
    return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_diagnostic, "relative_path"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_diagnostic, "path")), () => {
      const _p$28 = "";
      return _p$28;
    })]) }, { _0: "line", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_diagnostic, "line"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_match.val, _M0FP36vectie14moondesk_2dweb6bridge4text(1))), () => 1)]) }, { _0: "column", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_diagnostic, "column"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_match.val, _M0FP36vectie14moondesk_2dweb6bridge4text(2))), () => 1)]) }], 3));
  };
  v_diagnostic_location.val = _p$25;
  const _p$26 = (v_location, v_label) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$27 = "button";
    const v_button = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "createElement", [_p$27]);
    const _p$28 = "button";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "type", _p$28);
    const _p$29 = "source-semantic-result";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "className", _p$29);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "dataset"), "semanticPath", _M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "path"));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "dataset"), "semanticLine", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "line")]));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_button, "dataset"), "semanticColumn", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "column")]));
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "textContent", v_label);
    return v_button;
  };
  v_location_button.val = _p$26;
  const _p$27 = (v_parts, v_payload) => {
    const v_diagnostics = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_scope = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_results = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_results.val, [v_parts]);
    const _p$28 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("HTMLElement"), "prototype"), "isPrototypeOf", [v_results]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$28)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    v_diagnostics.val = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "diagnostics")])) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "diagnostics") : _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_results, "replaceChildren", []);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$29 = "p";
    const v_summary = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "createElement", [_p$29]);
    const _tmp$3 = v_diagnostics.val;
    const _p$30 = (v_item) => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "level");
      const _p$31 = "error";
      const _p$32 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$31);
      return _p$32;
    };
    const v_errors = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "filter", [_p$30]), "length");
    const _tmp$4 = v_diagnostics.val;
    const _p$31 = (v_item) => {
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "level");
      const _p$32 = "warning";
      const _p$33 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$32);
      return _p$33;
    };
    const v_warnings = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "filter", [_p$31]), "length");
    let _tmp$5;
    const _p$32 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_errors, 0, ">");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$32)) {
      const _p$33 = "source-semantic-message has-problem";
      _tmp$5 = _p$33;
    } else {
      const _p$33 = "source-semantic-message";
      _tmp$5 = _p$33;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_summary, "className", _tmp$5);
    v_scope.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "scope"), () => {
      const _p$33 = "MoonBit compiler";
      return _p$33;
    });
    let _tmp$6;
    const _p$33 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_diagnostics.val, "length"), 0);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$33)) {
      const _p$34 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_scope.val)}: no reported issues`;
      _tmp$6 = _p$34;
    } else {
      const _p$34 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_scope.val)}: ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_errors)} errors · ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_warnings)} warnings`;
      _tmp$6 = _p$34;
    }
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_summary, "textContent", _tmp$6);
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_results, "append", [v_summary]);
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(v_diagnostics.val, "slice", [0, 50]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$4) {
        const item_24441 = _bind$5[_];
        const v_location = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_diagnostic_location.val, [item_24441]);
        const _tmp$8 = v_location_button.val;
        const _p$34 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_24441, "level"), () => {
          const _p$35 = "diagnostic";
          return _p$35;
        }))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "path"))}:${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_24441, "loc"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "line")))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(item_24441, "message"), () => {
          const _p$35 = "";
          return _p$35;
        }))}`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_results, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [v_location, _p$34])]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_install_result_navigation.val, [v_parts, _M0FP36vectie14moondesk_2dweb6bridge4call(v_diagnostics.val, "map", [v_diagnostic_location.val])]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_render_compiler_diagnostics.val = _p$27;
  const _p$28 = (v_parts, v_locations) => {
    const v_results = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_results.val, [v_parts]);
    const _p$29 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_results);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$29, () => {
      const _p$30 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_locations, "length"));
      return _p$30;
    }))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
    const _p$30 = "div";
    const v_nav = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "createElement", [_p$30]);
    const _p$31 = "source-editor-toolbar";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_nav, "className", _p$31);
    const _p$32 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const v_index = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$32);
    const _p$33 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const _p$34 = "Previous result";
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$33, _p$34]);
    const _p$35 = "Next result";
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$3, _M0FP36vectie14moondesk_2dweb6bridge4list([1, _p$35])]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$4) {
        const item_25052 = _bind$5[_];
        const v_delta = _M0FP36vectie14moondesk_2dweb6bridge3get(item_25052, "0");
        const v_label = _M0FP36vectie14moondesk_2dweb6bridge3get(item_25052, "1");
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("document");
        const _p$36 = "button";
        const v_button = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "createElement", [_p$36]);
        const _p$37 = "button";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "type", _p$37);
        const _p$38 = "secondary-button";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "className", _p$38);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_button, "textContent", v_label);
        const _p$39 = "click";
        const _p$40 = () => {
          const _p$41 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index.val, v_delta), _M0FP36vectie14moondesk_2dweb6bridge3get(v_locations, "length"))), _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_locations, "length")));
          v_index.val = _p$41;
          v_index.val;
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reveal_source_location.val, [v_parts, _M0FP36vectie14moondesk_2dweb6bridge3get(v_locations, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index.val))]);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_button, "addEventListener", [_p$39, _p$40]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_nav, "append", [v_button]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(v_results, "append", [v_nav]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_install_result_navigation.val = _p$28;
  const _p$29 = (v_payload) => {
    const _p$30 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "locations")]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$30)) {
      return _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    }
    const v_seen = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), []);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "locations");
    const _p$31 = (v_location) => {
      const v_path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_line = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_column = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _p$32 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_location);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$32, () => {
        const _p$33 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_location);
        const _p$34 = "object";
        const _p$35 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$33, _p$34);
        return _p$35;
      }))) {
        return false;
      }
      v_path.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "path"), () => {
        const _p$33 = "";
        return _p$33;
      })]);
      v_line.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "line")]);
      v_column.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "column")]);
      const _p$33 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_path.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$33, () => {
        const _tmp$3 = v_path.val;
        const _p$34 = "/";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "startsWith", [_p$34]);
      }), () => {
        const _tmp$3 = v_path.val;
        const _p$34 = "\u0000";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "includes", [_p$34]);
      }), () => {
        const _tmp$3 = v_path.val;
        const _p$34 = "/";
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "split", [_p$34]);
        const _p$35 = "..";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "includes", [_p$35]);
      }), () => {
        const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isSafeInteger", [v_line.val]));
        return _p$34;
      }), () => {
        const _p$34 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_line.val, 1, "<");
        return _p$34;
      }), () => {
        const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isSafeInteger", [v_column.val]));
        return _p$34;
      }), () => {
        const _p$34 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_column.val, 1, "<");
        return _p$34;
      }))) {
        return false;
      }
      const _p$34 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_path.val)}:${_M0FP36vectie14moondesk_2dweb6bridge4text(v_line.val)}:${_M0FP36vectie14moondesk_2dweb6bridge4text(v_column.val)}`;
      const v_key = _p$34;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_seen, "has", [v_key]))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_seen, "add", [v_key]);
      return true;
    };
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "filter", [_p$31]);
  };
  v_semantic_locations.val = _p$29;
  const _p$30 = (v_parts) => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [v_parts]), "path") }, { _0: "start", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "selectionStart") }, { _0: "end", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "selectionEnd") }, { _0: "direction", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "selectionDirection") }, { _0: "scrollTop", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "scrollTop") }, { _0: "scrollLeft", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "scrollLeft") }, { _0: "text", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value") }], 7));
  v_navigation_snapshot.val = _p$30;
  _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js19navigation__message(v_navigation_message);
  _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js16sync__navigation(v_sync_navigation, v_navigation, v_semantic_context);
  _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js16navigate__action(bindings, v_navigate_action, v_navigation, v_navigation_message, v_sync_navigation, v_reveal_source_location, v_semantic_context);
  _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js24reveal__source__location(v_reveal_source_location, v_semantic_context, v_navigation, v_navigation_snapshot, v_navigation_message, v_sync_navigation, v_apply_pending_reveal);
  const _p$31 = (v_parts) => {
    const v_pending = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_start = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_end = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_line_height = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    v_pending.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_navigation.val, "pending");
    const _p$32 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_pending.val);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$32)) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_context = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_semantic_context.val, [v_parts]);
    const _p$33 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending.val, "target"), "path"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$33, () => {
      const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending.val, "origin"), "path"));
      return _p$34;
    }))) {
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_navigation.val, "cancel", []);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_navigation.val, [v_parts]);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending.val, "target"), "path"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$34, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "disabled")))) {
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    }
    const v_location = _M0FP36vectie14moondesk_2dweb6bridge4call(v_navigation.val, "arrive", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path")]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value");
    const _p$35 = "\n";
    const v_lines = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "split", [_p$35]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
    const _p$36 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const _p$37 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "line"), () => 1)) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
    const v_line_index = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "max", [0, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "min", [_p$36, _p$37])]);
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_lines, "slice", [0, v_line_index]);
    const _p$38 = (v_sum, v_line) => _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(v_sum, _M0FP36vectie14moondesk_2dweb6bridge3get(v_line, "length")), 1);
    const v_base = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "reduce", [_p$38, 0]);
    const _p$39 = (v_value) => {
      const v_offset = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "max", [0, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"), "length"), v_value])]));
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$40 = "[\\uD800-\\uDBFF]";
      const _p$41 = "";
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_p$40, _p$41]);
      const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value");
      const _p$42 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_offset.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "test", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$8, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$42)), () => {
        const _p$43 = "";
        return _p$43;
      })]), () => {
        const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
        const _p$43 = "[\\uDC00-\\uDFFF]";
        const _p$44 = "";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$9, [_p$43, _p$44]), "test", [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_offset.val)), () => {
          const _p$45 = "";
          return _p$45;
        })]);
      }))) {
        const _p$43 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_offset.val) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
        v_offset.val = _p$43;
        v_offset.val;
      }
      return v_offset.val;
    };
    const v_clamp = _p$39;
    v_start.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clamp, [_M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "start"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "offset")), () => {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lines, _M0FP36vectie14moondesk_2dweb6bridge4text(v_line_index)), "length");
      const _p$40 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "column"), () => 1)) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
      return _M0FP36vectie14moondesk_2dweb6bridge3add(v_base, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "min", [_tmp$7, _p$40]));
    })]);
    v_end.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clamp, [_M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "end"), () => v_start.val)]);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "focus", []);
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "setSelectionRange", [v_start.val, v_end.val, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "direction"), () => {
      const _p$40 = "none";
      return _p$40;
    })]);
    v_line_height.val = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "parseFloat", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("getComputedStyle"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor")]), "lineHeight")]), () => 20);
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "scrollTop", _M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "scrollTop"), () => {
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Math");
      const _p$40 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_line_index) * _M0FP36vectie14moondesk_2dweb6bridge6number(v_line_height.val);
      const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge6number(_p$40);
      const _p$41 = _M0FP36vectie14moondesk_2dweb6bridge6number(v_line_height.val) * _M0FP36vectie14moondesk_2dweb6bridge6number(3);
      const _p$42 = _tmp$7 - _M0FP36vectie14moondesk_2dweb6bridge6number(_p$41);
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "max", [0, _p$42]);
    }));
    _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "scrollLeft", _M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "scrollLeft"), () => 0));
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_remember_position.val, [v_parts]);
    const _tmp$6 = v_navigation_message.val;
    let _tmp$7;
    const _p$40 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "text"), _M0FP36vectie14moondesk_2dweb6bridge7missing);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$40, () => {
      const _p$41 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_location, "text"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor"), "value"));
      return _p$41;
    }))) {
      const _p$41 = "Returned to location; text changed, selection is bounded to current content";
      _tmp$7 = _p$41;
    } else {
      const _p$41 = `Location: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_context, "path"))}`;
      _tmp$7 = _p$41;
    }
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [v_parts, _tmp$7]);
    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_editor.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_parts, "editor")]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_apply_pending_reveal.val = _p$31;
  const _p$32 = (v_element) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_editor_parts.val, [v_element]);
    let v_parts;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_parts = _ok._0;
    } else {
      return _bind$3;
    }
    const _p$33 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$33)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    }
    const _tmp$2 = v_semantic_request.val;
    const _p$34 = "diagnostics";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [v_parts, _p$34]);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1071(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS6358State__0(_cont_param, v_render_compiler_diagnostics, v_parts));
        let _tmp$4;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$4 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$4;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$4 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$5 = _tmp$4;
    if (_tmp$5.$tag === 1) {
      const _Some = _tmp$5;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1071(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS6358State__0(_payload, v_render_compiler_diagnostics, v_parts));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_run_compiler_diagnostics.val = _p$32;
  const _p$33 = (v_element) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_editor_parts.val, [v_element]);
    let v_parts;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_parts = _ok._0;
    } else {
      return _bind$3;
    }
    const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$34)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    }
    const _tmp$2 = v_semantic_request.val;
    const _p$35 = "definition";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [v_parts, _p$35]);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1072(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS6518State__0(_cont_param, v_set_semantic_message, v_semantic_locations, v_reveal_source_location, v_parts));
        let _tmp$4;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$4 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$4;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$4 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$5 = _tmp$4;
    if (_tmp$5.$tag === 1) {
      const _Some = _tmp$5;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1072(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS6518State__0(_payload, v_set_semantic_message, v_semantic_locations, v_reveal_source_location, v_parts));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_run_definition_lookup.val = _p$33;
  const _p$34 = (v_element) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_editor_parts.val, [v_element]);
    let v_parts;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      v_parts = _ok._0;
    } else {
      return _bind$3;
    }
    const _p$35 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_parts);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$35)) {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
    }
    const _tmp$2 = v_semantic_request.val;
    const _p$36 = "references";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [v_parts, _p$36]);
    let _tmp$3;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$3 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1073(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS6698State__0(_cont_param, v_semantic_results, v_location_button, v_install_result_navigation, v_semantic_locations, v_parts));
        let _tmp$4;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$4 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$4;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$4 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$5 = _tmp$4;
    if (_tmp$5.$tag === 1) {
      const _Some = _tmp$5;
      const _payload = _Some._0;
      return _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initializeN16_2aasync__driverS1073(new _M0DTP36vectie14moondesk_2dweb27source__editor__runtime__js69_24vectie_2fmoondesk_2dweb_2fsource__editor__runtime__js_2einitializeL5StateS6698State__0(_payload, v_semantic_results, v_location_button, v_install_result_navigation, v_semantic_locations, v_parts));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
  v_run_references_lookup.val = _p$34;
  _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js32install__source__editor__runtime(bindings, v_install_source_editor_runtime, v_installed, v_editor_parts, v_sync_code_outline, v_navigation, v_sync_editor, v_close_completions, v_remember_position, v_accept_completion, v_completion_state, v_reveal_source_location, v_select_code_outline, v_navigate_action, v_run_compiler_diagnostics, v_run_definition_lookup, v_run_references_lookup, v_show_completions, v_semantic_context, v_reveal_local_definition, v_move_completion);
  const _p$35 = "async";
  const _p$36 = "break";
  const _p$37 = "catch";
  const _p$38 = "const";
  const _p$39 = "continue";
  const _p$40 = "derive";
  const _p$41 = "else";
  const _p$42 = "enum";
  const _p$43 = "extern";
  const _p$44 = "fn";
  const _p$45 = "for";
  const _p$46 = "guard";
  const _p$47 = "if";
  const _p$48 = "impl";
  const _p$49 = "in";
  const _p$50 = "let";
  const _p$51 = "match";
  const _p$52 = "mut";
  const _p$53 = "noraise";
  const _p$54 = "priv";
  const _p$55 = "pub";
  const _p$56 = "raise";
  const _p$57 = "return";
  const _p$58 = "struct";
  const _p$59 = "suberror";
  const _p$60 = "test";
  const _p$61 = "trait";
  const _p$62 = "try";
  const _p$63 = "type";
  const _p$64 = "using";
  const _p$65 = "while";
  const _p$66 = "with";
  const _p$67 = "where";
  const _tmp$2 = { _0: "MoonBit", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$35, _p$36, _p$37, _p$38, _p$39, _p$40, _p$41, _p$42, _p$43, _p$44, _p$45, _p$46, _p$47, _p$48, _p$49, _p$50, _p$51, _p$52, _p$53, _p$54, _p$55, _p$56, _p$57, _p$58, _p$59, _p$60, _p$61, _p$62, _p$63, _p$64, _p$65, _p$66, _p$67]) };
  const _p$68 = "async";
  const _p$69 = "await";
  const _p$70 = "break";
  const _p$71 = "case";
  const _p$72 = "catch";
  const _p$73 = "class";
  const _p$74 = "const";
  const _p$75 = "continue";
  const _p$76 = "default";
  const _p$77 = "delete";
  const _p$78 = "do";
  const _p$79 = "else";
  const _p$80 = "export";
  const _p$81 = "extends";
  const _p$82 = "false";
  const _p$83 = "finally";
  const _p$84 = "for";
  const _p$85 = "from";
  const _p$86 = "function";
  const _p$87 = "if";
  const _p$88 = "import";
  const _p$89 = "in";
  const _p$90 = "instanceof";
  const _p$91 = "let";
  const _p$92 = "new";
  const _p$93 = "null";
  const _p$94 = "of";
  const _p$95 = "return";
  const _p$96 = "static";
  const _p$97 = "super";
  const _p$98 = "switch";
  const _p$99 = "this";
  const _p$100 = "throw";
  const _p$101 = "true";
  const _p$102 = "try";
  const _p$103 = "typeof";
  const _p$104 = "undefined";
  const _p$105 = "var";
  const _p$106 = "while";
  const _p$107 = "yield";
  const _tmp$3 = { _0: "JavaScript", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$68, _p$69, _p$70, _p$71, _p$72, _p$73, _p$74, _p$75, _p$76, _p$77, _p$78, _p$79, _p$80, _p$81, _p$82, _p$83, _p$84, _p$85, _p$86, _p$87, _p$88, _p$89, _p$90, _p$91, _p$92, _p$93, _p$94, _p$95, _p$96, _p$97, _p$98, _p$99, _p$100, _p$101, _p$102, _p$103, _p$104, _p$105, _p$106, _p$107]) };
  const _p$108 = "abstract";
  const _p$109 = "any";
  const _p$110 = "as";
  const _p$111 = "async";
  const _p$112 = "await";
  const _p$113 = "boolean";
  const _p$114 = "class";
  const _p$115 = "const";
  const _p$116 = "declare";
  const _p$117 = "else";
  const _p$118 = "enum";
  const _p$119 = "export";
  const _p$120 = "extends";
  const _p$121 = "false";
  const _p$122 = "for";
  const _p$123 = "from";
  const _p$124 = "function";
  const _p$125 = "if";
  const _p$126 = "implements";
  const _p$127 = "import";
  const _p$128 = "in";
  const _p$129 = "interface";
  const _p$130 = "keyof";
  const _p$131 = "let";
  const _p$132 = "never";
  const _p$133 = "new";
  const _p$134 = "null";
  const _p$135 = "number";
  const _p$136 = "of";
  const _p$137 = "private";
  const _p$138 = "protected";
  const _p$139 = "public";
  const _p$140 = "readonly";
  const _p$141 = "return";
  const _p$142 = "static";
  const _p$143 = "string";
  const _p$144 = "super";
  const _p$145 = "this";
  const _p$146 = "true";
  const _p$147 = "type";
  const _p$148 = "typeof";
  const _p$149 = "undefined";
  const _p$150 = "unknown";
  const _p$151 = "var";
  const _p$152 = "void";
  const _p$153 = "while";
  const _tmp$4 = { _0: "TypeScript", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$108, _p$109, _p$110, _p$111, _p$112, _p$113, _p$114, _p$115, _p$116, _p$117, _p$118, _p$119, _p$120, _p$121, _p$122, _p$123, _p$124, _p$125, _p$126, _p$127, _p$128, _p$129, _p$130, _p$131, _p$132, _p$133, _p$134, _p$135, _p$136, _p$137, _p$138, _p$139, _p$140, _p$141, _p$142, _p$143, _p$144, _p$145, _p$146, _p$147, _p$148, _p$149, _p$150, _p$151, _p$152, _p$153]) };
  const _p$154 = "false";
  const _p$155 = "null";
  const _p$156 = "true";
  const _tmp$5 = { _0: "JSON", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$154, _p$155, _p$156]) };
  const _p$157 = "and";
  const _p$158 = "as";
  const _p$159 = "assert";
  const _p$160 = "async";
  const _p$161 = "await";
  const _p$162 = "break";
  const _p$163 = "class";
  const _p$164 = "continue";
  const _p$165 = "def";
  const _p$166 = "del";
  const _p$167 = "elif";
  const _p$168 = "else";
  const _p$169 = "except";
  const _p$170 = "False";
  const _p$171 = "finally";
  const _p$172 = "for";
  const _p$173 = "from";
  const _p$174 = "global";
  const _p$175 = "if";
  const _p$176 = "import";
  const _p$177 = "in";
  const _p$178 = "is";
  const _p$179 = "lambda";
  const _p$180 = "None";
  const _p$181 = "nonlocal";
  const _p$182 = "not";
  const _p$183 = "or";
  const _p$184 = "pass";
  const _p$185 = "raise";
  const _p$186 = "return";
  const _p$187 = "True";
  const _p$188 = "try";
  const _p$189 = "while";
  const _p$190 = "with";
  const _p$191 = "yield";
  v__k_e_y_w_o_r_d_s.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "Python", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_p$157, _p$158, _p$159, _p$160, _p$161, _p$162, _p$163, _p$164, _p$165, _p$166, _p$167, _p$168, _p$169, _p$170, _p$171, _p$172, _p$173, _p$174, _p$175, _p$176, _p$177, _p$178, _p$179, _p$180, _p$181, _p$182, _p$183, _p$184, _p$185, _p$186, _p$187, _p$188, _p$189, _p$190, _p$191]) }], 5));
  const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
  const _p$192 = "class";
  const _p$193 = "const";
  const _p$194 = "def";
  const _p$195 = "enum";
  const _p$196 = "fn";
  const _p$197 = "function";
  const _p$198 = "interface";
  const _p$199 = "let";
  const _p$200 = "struct";
  const _p$201 = "suberror";
  const _p$202 = "trait";
  const _p$203 = "type";
  const _p$204 = "var";
  v__d_e_f_i_n_i_t_i_o_n__w_o_r_d_s.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$6, [_M0FP36vectie14moondesk_2dweb6bridge4list([_p$192, _p$193, _p$194, _p$195, _p$196, _p$197, _p$198, _p$199, _p$200, _p$201, _p$202, _p$203, _p$204])]);
  v__m_a_x__h_i_g_h_l_i_g_h_t__c_h_a_r_a_c_t_e_r_s.val = 120000;
  v_installed.val = false;
  v_completion_state.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
  v_completion_list_sequence.val = 0;
  v_navigation.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "SourceNavigation"), []);
  v_rendered_highlights.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakMap"), []);
  v_position_memory.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "SourcePositionMemory"), []);
  v_editor_identities.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakMap"), []);
  v_open_buffers.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
  v_type_script_services.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Map"), []);
  v_type_script_module.val = _M0FP36vectie14moondesk_2dweb6bridge7missing;
  v_outline_cache.val = _M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("WeakMap"), []);
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "semanticLocations", _1: v_semantic_locations.val }, { _0: "installSourceEditorRuntime", _1: v_install_source_editor_runtime.val }], 2));
}

const deskModule = _M0FP36vectie14moondesk_2dweb27source__editor__runtime__js10initialize({"syncMarkdownLinks": deskImport0["syncMarkdownLinks"], "changeMarkdownLinks": deskImport0["changeMarkdownLinks"], "actMarkdownLinks": deskImport0["actMarkdownLinks"], "syncJsonExplorer": deskImport1["syncJsonExplorer"], "actJsonExplorer": deskImport1["actJsonExplorer"], "changeJsonReplacement": deskImport1["changeJsonReplacement"], "changeJsonInsertion": deskImport1["changeJsonInsertion"], "changeJsonMove": deskImport1["changeJsonMove"], "changeJsonCopy": deskImport1["changeJsonCopy"], "changeJsonOrder": deskImport1["changeJsonOrder"], "syncJsonComparison": deskImport2["syncJsonComparison"], "changeJsonComparison": deskImport2["changeJsonComparison"], "actJsonComparison": deskImport2["actJsonComparison"], "codeOutline": deskImport3["codeOutline"], "parseSourceLocation": deskImport4["parseSourceLocation"], "SourceNavigation": deskImport4["SourceNavigation"], "SourcePositionMemory": deskImport5["SourcePositionMemory"], "setUiText": deskImport6["setUiText"], "syncTableDerive": deskImport7["syncTableDerive"], "changeTableDerive": deskImport7["changeTableDerive"], "actTableDerive": deskImport7["actTableDerive"], "syncTableDeduplicate": deskImport8["syncTableDeduplicate"], "changeTableDeduplicate": deskImport8["changeTableDeduplicate"], "actTableDeduplicate": deskImport8["actTableDeduplicate"], "syncTableReshape": deskImport9["syncTableReshape"], "changeTableReshape": deskImport9["changeTableReshape"], "actTableReshape": deskImport9["actTableReshape"], "load:./source-typescript-service.js": () => import("./source-typescript-service.js"), "load:./moonstem-preview-runtime.js": () => import("./moonstem-preview-runtime.js")});
export const semanticLocations = deskModule["semanticLocations"];
export const installSourceEditorRuntime = deskModule["installSourceEditorRuntime"];
