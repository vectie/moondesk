// Generated from ui/desk-web/specialist_builder_js/module.mbt by scripts/build-web.mbtx
import * as deskImport0 from "./specialist-task-files.js"
import * as deskImport1 from "./specialist-portable.js"
import * as deskImport2 from "./specialist-task-form.js"
import * as deskImport3 from "./specialist-task-csv.js"
import * as deskImport4 from "./specialist-task-jsonl.js"
import * as deskImport5 from "./specialist-task-explorer.js"
import * as deskImport6 from "./specialist-task-batch.js"
import * as deskImport7 from "./specialist-task-results.js"
import * as deskImport8 from "./specialist-task-refinement.js"
import * as deskImport9 from "./specialist-composition.js"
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12208State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12208State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12208State__1(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12208State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12908State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12908State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS129019_2adefer__try_2f796(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS129019_2adefer__try_2f796.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12908State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12908State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13398State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13398State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS133919_2adefer__try_2f820(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS133919_2adefer__try_2f820.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13398State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13398State__2.prototype.$tag = 2;
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13448State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13448State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13448State__1(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13448State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14108State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14108State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS141019_2adefer__try_2f845(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS141019_2adefer__try_2f845.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14108State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14108State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14698State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14698State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS146919_2adefer__try_2f901(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS146919_2adefer__try_2f901.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14698State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14698State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15228State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15228State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS152219_2adefer__try_2f927(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS152219_2adefer__try_2f927.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15228State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15228State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15788State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15788State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS157819_2adefer__try_2f962(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS157819_2adefer__try_2f962.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15788State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15788State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16328State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16328State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS163220_2adefer__try_2f1033(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS163220_2adefer__try_2f1033.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16328State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16328State__2.prototype.$tag = 2;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16378State__0(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16378State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16378State__1(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16378State__1.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12528State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12528State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12488State__0(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12488State__0.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12958State__0(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12958State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14158State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14158State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14748State__0(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14748State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15278State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15278State__0.prototype.$tag = 0;
function _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15838State__0(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15838State__0.prototype.$tag = 0;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS430 = 1;
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moondesk_2dweb6bridge11null__value = _p;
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
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS430;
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
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(_state) {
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
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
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
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS436(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(_state) {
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
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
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
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS450(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(_state) {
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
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
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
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
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS490GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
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
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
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
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS532GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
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
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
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
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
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
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS555GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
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
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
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
function _M0FP36vectie14moondesk_2dweb6bridge12throw__error(error) {
  const signal = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("AbortSignal"), "abort", [error]);
  return _M0FP36vectie14moondesk_2dweb6bridge4call(signal, "throwIfAborted", []);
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
function _M0FP36vectie14moondesk_2dweb6bridge4omit(input, keys) {
  const result = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)), input]);
  const _bind$3 = keys.len;
  const _bind$4 = keys.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const key = _bind$4[_];
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Reflect"), "deleteProperty", [result, key]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS878(_state) {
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS878(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_cont_param));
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
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS878(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_cont_param));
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
      return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS878(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS2298State__0(_payload));
    }
  }
  return _M0FP36vectie14moondesk_2dweb6bridge14attempt__asyncN16_2aasync__driverS878(new _M0DTP36vectie14moondesk_2dweb6bridge52_24vectie_2fmoondesk_2dweb_2fbridge_2eattempt__asyncL5StateS22912_2atry_2f186(_err));
}
function _M0FP36vectie14moondesk_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moondesk_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moondesk_2dweb6bridge8variadic(f) {
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Proxy");
  const _p$2 = (_discard_, _discard_$2, args) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(f, [args]);
  return _M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [f, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "apply", _1: _p$2 }], 1))]);
}
function _M0FP36vectie14moondesk_2dweb6bridge6remove(target, key) {
  return _M0FP36vectie14moondesk_2dweb6bridge7present(target) ? _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Reflect"), "deleteProperty", [target, key]) : true;
}
function _M0FP36vectie14moondesk_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moondesk_2dweb6bridge7checked(() => _M0FP36vectie14moondesk_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS919(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._1;
      const _cont_param = _State_0._0;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_arg, [_cont_param]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$3));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const v_catalog_records = _State_1._1;
      const _cont_param = _State_1._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "ok"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$3 = "Installed MoonBooks could not be loaded. Retry when Desk is connected.";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$3, [_p$3]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$4);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
      }
      const _arg = v_catalog_records.val;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "json", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12208State__0(_cont_param$2, _arg));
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12208State__0(_payload, _arg);
        continue;
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS920(_state) {
  const _State_0 = _state;
  const v_current = _State_0._4;
  const v_fail = _State_0._3;
  const v_try_generation = _State_0._2;
  const v_state = _State_0._1;
  const _cont_param = _State_0._0;
  if (_cont_param.$tag === 1) {
    const _Ok = _cont_param;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _Err = _cont_param;
    const _failure = _Err._0;
    const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_try_generation.val);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "preparing", false);
      const _p$3 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "pending", _p$3);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_fail, [_failure]);
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS921(_state) {
  const _State_0 = _state;
  const v_current = _State_0._10;
  const v_preset = _State_0._9;
  const v_prepared_prompt = _State_0._8;
  const v_validate_book = _State_0._7;
  const v_try_generation = _State_0._6;
  const v_state = _State_0._5;
  const v_id = _State_0._4;
  const v_dispatch = _State_0._3;
  const v_scope = _State_0._2;
  const v_clone = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_try_generation.val);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
    return _p$3;
  }))) {
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "agents", _cont_param);
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_validate_book, [v_preset.val]);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_clone.val, [v_preset.val]);
  let v_record;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    v_record = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_id, []);
  let v_request_id;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    v_request_id = _ok._0;
  } else {
    return _bind$5;
  }
  const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_prepared_prompt, "length"), 48000, ">");
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
    const _p$4 = "The specialist brief exceeds the 48,000-character chat limit. Revise it before trying.";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$2, [_p$4]);
    let _tmp$3;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$3 = _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$3);
    let _tmp$4;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$4 = _ok._0;
    } else {
      return _bind$7;
    }
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "pending", v_request_id);
  const _p$4 = "prepare-specialist";
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "book"), "workspace_id");
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "request_id", _1: v_request_id }, { _0: "library_scope", _1: v_scope }, { _0: "book_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "book"), "book_id") }, { _0: "version", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "book"), "version") }, { _0: "capabilities", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "capabilities") }, { _0: "knowledge_paths", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "knowledge_paths") }], 6))]);
  let _tmp$3;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$3 = _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$4 = _tmp$3;
  const _p$5 = "";
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_dispatch, [_p$4, _tmp$2, v_prepared_prompt, _tmp$4, _p$5]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true));
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS922(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$796 = _state$2;
        const _defer = _$42$defer_try$47$796._1;
        const _err = _$42$defer_try$47$796._0;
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
        const v_current = _State_2._4;
        const v_fail = _State_2._3;
        const v_generation = _State_2._2;
        const v_state = _State_2._1;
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
          const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_generation.val);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$2, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open")))) {
            let _err$2;
            _L$2: {
              _L$3: {
                const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_fail, [_failure]);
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
              _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS129019_2adefer__try_2f796(_err$2, _defer$2);
              continue _L;
            }
          }
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12908State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS923(_state) {
  const _State_0 = _state;
  const v_current = _State_0._3;
  const v_generation = _State_0._2;
  const v_state = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_generation.val);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
    return _p$3;
  }))) {
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "agents", _cont_param);
  let _tmp$2;
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "length"))) {
    const _p$3 = "";
    _tmp$2 = _p$3;
  } else {
    const _p$3 = "Create or import a MoonBook first, then return here.";
    _tmp$2 = _p$3;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _tmp$2);
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS924(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$820 = _state$2;
        const _defer = _$42$defer_try$47$820._1;
        const _err = _$42$defer_try$47$820._0;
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
        const v_current = _State_2._4;
        const v_fail = _State_2._3;
        const v_import_generation = _State_2._2;
        const v_state = _State_2._1;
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
          const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_import_generation.val);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$2, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open")))) {
            let _bind$4;
            let _err$2;
            _L$2: {
              _L$3: {
                const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_fail, [_failure]);
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _bind$4 = _ok._0;
                } else {
                  const _err$3 = _bind$5;
                  _err$2 = _err$3._0;
                  break _L$3;
                }
                break _L$2;
              }
              _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS133919_2adefer__try_2f820(_err$2, _defer$2);
              continue _L;
            }
            const _bind$5 = _defer$2();
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _ok._0;
            } else {
              return _bind$5;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$4));
          }
          const _bind$4 = false;
          const _bind$5 = _defer$2();
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$4));
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13398State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS925(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_creator = _State_0._5;
      const v_current = _State_0._4;
      const v_import_generation = _State_0._3;
      const v_state = _State_0._2;
      const bindings = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_import_generation.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
        const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
        return _p$3;
      }))) {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "agents", _cont_param);
      let _tmp$3;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "matchingCreatorBooks"), [v_creator, _cont_param]);
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$4, "length"))) {
        const _p$3 = "Review the imported definition and explicitly choose its installed Book. Use imported definition replaces only the current draft; Create and Save remain separate.";
        _tmp$3 = _p$3;
      } else {
        const _p$3 = "No compatible installed Book is ready. The exact Book ID, version and preferred capabilities must match. Nothing has been imported or saved.";
        _tmp$3 = _p$3;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _tmp$3);
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._11;
      const _cont = _State_1._10;
      const v_current = _State_1._9;
      const v_file = _State_1._8;
      const v_load_catalog = _State_1._7;
      const v_import_generation = _State_1._6;
      const v_state = _State_1._5;
      const v_specialist_brief = _State_1._4;
      const v_valid_preset = _State_1._3;
      const v_text = _State_1._2;
      const bindings = _State_1._1;
      const _cont_param = _State_1._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_import_generation.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
        const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
        return _p$3;
      }))) {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
      }
      const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "byteLength"), _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "portableByteLimit"), ">");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$4 = "Choose a creator JSON file no larger than 256 KiB.";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$3, [_p$4]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$4);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
      }
      const v_content = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("TextDecoder");
        const _p$4 = "utf-8";
        v_content.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$4, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fatal", _1: true }], 1))]), "decode", [_cont_param]);
        v_content.val;
        return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
      });
      if (_bind$3.$tag === 1) {
        const _Ok = _bind$3;
        const _x = _Ok._0;
        if (_x.$tag === 1) {
          const _Some = _x;
          const _result = _Some._0;
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
        }
      } else {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$4 = "The creator file must contain valid UTF-8 text.";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$3, [_p$4]);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$4);
        let _tmp$5;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$5 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseCreator"), [v_content.val, v_valid_preset.val]);
      let v_creator;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v_creator = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_specialist_brief.val, [v_creator]);
      let _tmp$3;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$3 = _ok._0;
      } else {
        return _bind$5;
      }
      const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, "length"), 48000, ">");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$4)) {
        const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$5 = "The imported brief exceeds the 48,000-character chat limit.";
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$4, [_p$5]);
        let _tmp$5;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$5 = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$5);
        let _tmp$6;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$6 = _ok._0;
        } else {
          return _bind$7;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$6));
      }
      const _tmp$4 = { _0: "creator", _1: v_creator };
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "name")]);
      let _tmp$5;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$5 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "slice", [0, 200]);
      let _tmp$6;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$6 = _ok._0;
      } else {
        return _bind$7;
      }
      const _tmp$7 = { _0: "name", _1: _tmp$6 };
      const _p$5 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "portableImport", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$7, { _0: "workspace", _1: _p$5 }], 3)));
      const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_load_catalog, []);
      let _tmp$8;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$8 = _ok._0;
      } else {
        return _bind$8;
      }
      const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$8, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$10 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13448State__0(_cont_param$2, bindings, v_state, v_import_generation, v_current, v_creator));
          let _bind$11;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _bind$11 = _ok._0;
          } else {
            const _err$2 = _bind$10;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$11 === undefined) {
            return;
          } else {
            const _Some = _bind$11;
            const _payload = _Some;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$9;
      if (_bind$9.$tag === 1) {
        const _ok = _bind$9;
        _tmp$9 = _ok._0;
      } else {
        return _bind$9;
      }
      const _tmp$10 = _tmp$9;
      if (_tmp$10.$tag === 1) {
        const _Some = _tmp$10;
        const _payload = _Some._0;
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13448State__0(_payload, bindings, v_state, v_import_generation, v_current, v_creator);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS926(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$845 = _state$2;
        const _defer = _$42$defer_try$47$845._1;
        const _err = _$42$defer_try$47$845._0;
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
        const v_current = _State_2._4;
        const v_fail = _State_2._3;
        const v_import_generation = _State_2._2;
        const v_state = _State_2._1;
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
          const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_import_generation.val);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$2, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open")))) {
            let _bind$4;
            let _err$2;
            _L$2: {
              _L$3: {
                const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_fail, [_failure]);
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _bind$4 = _ok._0;
                } else {
                  const _err$3 = _bind$5;
                  _err$2 = _err$3._0;
                  break _L$3;
                }
                break _L$2;
              }
              _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS141019_2adefer__try_2f845(_err$2, _defer$2);
              continue _L;
            }
            const _bind$5 = _defer$2();
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _ok._0;
            } else {
              return _bind$5;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$4));
          }
          const _bind$4 = false;
          const _bind$5 = _defer$2();
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$4));
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14108State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS927(_state) {
  const _State_0 = _state;
  const v_draft = _State_0._13;
  const v_agent = _State_0._12;
  const v_before = _State_0._11;
  const v_current = _State_0._10;
  const v_pending = _State_0._9;
  const v_reset_task = _State_0._8;
  const v_validate_book = _State_0._7;
  const v_notify = _State_0._6;
  const v_import_generation = _State_0._5;
  const v_search_generation = _State_0._4;
  const v_base_record = _State_0._3;
  const v_state = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_import_generation.val);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
    return _p$3;
  }), () => {
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "portableImport"), v_pending);
    return _p$3;
  }))) {
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "agents", _cont_param);
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskValues"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv")])]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_before, _tmp$2);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
    const _p$4 = "Your current draft changed during the Book check. Review it, then use the imported definition again if you want to replace it.";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$3, [_p$4]);
    let _tmp$4;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$4 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$4);
    let _tmp$5;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$5 = _ok._0;
    } else {
      return _bind$5;
    }
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "matchingCreatorBooks"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending, "creator"), _cont_param]);
  let _tmp$3;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$3 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$4 = _tmp$3;
  const _p$4 = (v_agent$2) => {
    const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_agent$2, "workspace_id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_pending, "workspace"));
    return _p$5;
  };
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$4, "find", [_p$4]);
  let _tmp$5;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$5 = _ok._0;
  } else {
    return _bind$5;
  }
  v_agent.val = _tmp$5;
  const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_agent.val);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
    const _p$6 = "";
    _M0FP36vectie14moondesk_2dweb6bridge3put(v_pending, "workspace", _p$6);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
    const _p$7 = "The selected Book is no longer compatible or ready. Choose its exact identity and version again; your current work is unchanged.";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$6, [_p$7]);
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
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "bindImportedCreator"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending, "creator"), v_agent.val]);
  let _tmp$6;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$6 = _ok._0;
  } else {
    return _bind$6;
  }
  v_draft.val = _tmp$6;
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_validate_book, [v_draft.val]);
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "draft", v_draft.val);
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "created", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "editing", true);
  v_base_record.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
  v_base_record.val;
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_reset_task, []);
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "hits", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "searching", false);
  v_search_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_search_generation.val, 1);
  v_search_generation.val;
  const _p$6 = "";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "prepared", _p$6);
  const _p$7 = "Imported into an independent draft. Review the fields, then Create specialist, Try in chat and Save specialist. Nothing has been saved or sent.";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$7);
  const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true));
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS928(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$901 = _state$2;
        const _defer = _$42$defer_try$47$901._1;
        const _err = _$42$defer_try$47$901._0;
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
        const v_current = _State_2._4;
        const v_fail = _State_2._3;
        const v_task_file_generation = _State_2._2;
        const v_state = _State_2._1;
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
          const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_task_file_generation.val);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$2, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open")))) {
            let _bind$4;
            let _err$2;
            _L$2: {
              _L$3: {
                const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_fail, [_failure]);
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _bind$4 = _ok._0;
                } else {
                  const _err$3 = _bind$5;
                  _err$2 = _err$3._0;
                  break _L$3;
                }
                break _L$2;
              }
              _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS146919_2adefer__try_2f901(_err$2, _defer$2);
              continue _L;
            }
            const _bind$5 = _defer$2();
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _ok._0;
            } else {
              return _bind$5;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$4));
          }
          const _bind$4 = false;
          const _bind$5 = _defer$2();
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$4));
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14698State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS929(_state) {
  const _State_0 = _state;
  const v_creator = _State_0._7;
  const v_current = _State_0._6;
  const v_invalidate_file_previews = _State_0._5;
  const v_task_file_generation = _State_0._4;
  const v_state = _State_0._3;
  const v_specialist_brief = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_task_file_generation.val);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
    return _p$3;
  }), () => {
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), v_creator);
    return _p$3;
  }))) {
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
  }
  const v_files = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFiles")]), _M0FP36vectie14moondesk_2dweb6bridge4list([_cont_param])]));
  const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "withTaskFiles");
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_specialist_brief.val, [v_creator]);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, v_files]);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "taskFiles", v_files);
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_invalidate_file_previews, []);
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _ok._0;
  } else {
    return _bind$5;
  }
  const _p$3 = "Task file added. Review the exact brief; preview filled tasks or inspect CSV rows again. Nothing has been uploaded, saved or sent.";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$3);
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true));
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS930(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$927 = _state$2;
        const _defer = _$42$defer_try$47$927._1;
        const _err = _$42$defer_try$47$927._0;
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
        const v_current = _State_2._4;
        const v_fail = _State_2._3;
        const v_csv_generation = _State_2._2;
        const v_state = _State_2._1;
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
          const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_csv_generation.val);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$2, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open")))) {
            let _bind$4;
            let _err$2;
            _L$2: {
              _L$3: {
                const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_fail, [_failure]);
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _bind$4 = _ok._0;
                } else {
                  const _err$3 = _bind$5;
                  _err$2 = _err$3._0;
                  break _L$3;
                }
                break _L$2;
              }
              _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS152219_2adefer__try_2f927(_err$2, _defer$2);
              continue _L;
            }
            const _bind$5 = _defer$2();
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _ok._0;
            } else {
              return _bind$5;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$4));
          }
          const _bind$4 = false;
          const _bind$5 = _defer$2();
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$4));
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15228State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS931(_state) {
  const _State_0 = _state;
  const v_snapshot = _State_0._10;
  const v_label = _State_0._9;
  const v_bytes = _State_0._8;
  const v_current = _State_0._7;
  const v_format = _State_0._6;
  const v_file = _State_0._5;
  const v_csv_generation = _State_0._4;
  const v_state = _State_0._3;
  const v_text = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  v_bytes.val = _cont_param;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_csv_generation.val);
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
    return _p$3;
  }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => {
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created")]);
    let _tmp$2;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$2 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$3 = _tmp$2;
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_snapshot]);
    let _tmp$4;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$4 = _ok._0;
    } else {
      return _bind$5;
    }
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _tmp$4);
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$3);
  });
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$2)) {
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
  }
  const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_bytes.val, "byteLength"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskCsvLimits"), "bytes"), ">");
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
    const _p$4 = `Choose UTF-8 ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_label)} no larger than 512 KiB.`;
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$3, [_p$4]);
    let _tmp$4;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$4 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$4);
    let _tmp$5;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$5 = _ok._0;
    } else {
      return _bind$5;
    }
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
  }
  const v_source = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("TextDecoder");
    const _p$4 = "utf-8";
    v_source.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$4, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fatal", _1: true }, { _0: "ignoreBOM", _1: true }], 2))]), "decode", [v_bytes.val]);
    v_source.val;
    return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
  });
  if (_bind$4.$tag === 1) {
    const _Ok = _bind$4;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
    const _p$4 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_label)} must be valid UTF-8 text. Export it as UTF-8 and retry.`;
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$3, [_p$4]);
    let _tmp$4;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$4 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$4);
    let _tmp$5;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$5 = _ok._0;
    } else {
      return _bind$6;
    }
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
  }
  let v_csv;
  const _p$4 = "jsonl";
  const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_format, _p$4);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskJsonl"), [v_source.val]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      v_csv = _ok._0;
    } else {
      return _bind$5;
    }
  } else {
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskCsv"), [v_source.val]);
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      v_csv = _ok._0;
    } else {
      return _bind$5;
    }
  }
  const object_41720 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
  _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_41720, v_csv]);
  let _tmp$3;
  const _p$6 = "jsonl";
  const _p$7 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_format, _p$6);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
    _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "source");
  } else {
    _tmp$3 = v_source.val;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_41720, "source", _tmp$3);
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_41720, "creator", v_snapshot);
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "name")]);
  let _tmp$4;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$4 = _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$5 = _tmp$4;
  let _tmp$6;
  const _p$8 = "jsonl";
  const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_format, _p$8);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
    const _p$10 = ".csv";
    _tmp$6 = _p$10;
  } else {
    const _p$10 = "";
    _tmp$6 = _p$10;
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$5, _tmp$6), "slice", [0, 200]);
  let _tmp$7;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$7 = _ok._0;
  } else {
    return _bind$6;
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_41720, "name", _tmp$7);
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_41720, "mapping", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_41720, "inspected", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_41720, "selected", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_41720, "corrections", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
  _M0FP36vectie14moondesk_2dweb6bridge3put(object_41720, "editor", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "csv", object_41720);
  let _tmp$8;
  const _p$10 = "jsonl";
  const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_format, _p$10);
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
    const _p$12 = "JSONL string records converted to an editable CSV table. Table row 2 is JSONL line 1. Checkpoints preserve decoded fields, not original JSON spelling. ";
    _tmp$8 = _p$12;
  } else {
    const _p$12 = "";
    _tmp$8 = _p$12;
  }
  const _tmp$9 = _tmp$8;
  const _p$12 = "Map each template input explicitly, then inspect the filled tasks. No rows have been sent.";
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$9, _p$12));
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true));
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS932(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$962 = _state$2;
        const _defer = _$42$defer_try$47$962._1;
        const _err = _$42$defer_try$47$962._0;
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
        const v_current = _State_2._4;
        const v_fail = _State_2._3;
        const v_csv_generation = _State_2._2;
        const v_state = _State_2._1;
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
          const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_csv_generation.val);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$2, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open")))) {
            let _bind$4;
            let _err$2;
            _L$2: {
              _L$3: {
                const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_fail, [_failure]);
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _bind$4 = _ok._0;
                } else {
                  const _err$3 = _bind$5;
                  _err$2 = _err$3._0;
                  break _L$3;
                }
                break _L$2;
              }
              _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS157819_2adefer__try_2f962(_err$2, _defer$2);
              continue _L;
            }
            const _bind$5 = _defer$2();
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _ok._0;
            } else {
              return _bind$5;
            }
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$4));
          }
          const _bind$4 = false;
          const _bind$5 = _defer$2();
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_bind$4));
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15788State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS933(_state) {
  const _State_0 = _state;
  const v_snapshot = _State_0._8;
  const v_current = _State_0._7;
  const v_saved_task_creator = _State_0._6;
  const v_inspect_csv_rows = _State_0._5;
  const v_csv_generation = _State_0._4;
  const v_state = _State_0._3;
  const v_valid_preset = _State_0._2;
  const bindings = _State_0._1;
  const _cont_param = _State_0._0;
  const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_csv_generation.val);
  const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
    return _p$3;
  }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => {
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created")]);
    let _tmp$2;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$2 = _ok._0;
    } else {
      return _bind$4;
    }
    const _tmp$3 = _tmp$2;
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_snapshot]);
    let _tmp$4;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$4 = _ok._0;
    } else {
      return _bind$5;
    }
    const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _tmp$4);
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$3);
  });
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$2)) {
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
  }
  const _p$3 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "byteLength"), _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskBatchByteLimit"), ">");
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$3)) {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
    const _p$4 = "Choose a UTF-8 task checkpoint no larger than 4 MiB.";
    const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$3, [_p$4]);
    let _tmp$4;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$4 = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$4);
    let _tmp$5;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$5 = _ok._0;
    } else {
      return _bind$5;
    }
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
  }
  const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_saved_task_creator, []);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFiles"), "length"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
    const _p$4 = "Task-only files changed while reading. Clear them before restoring the checkpoint; your current work is kept.";
    const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$3, [_p$4]);
    let _tmp$4;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$4 = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$4);
    let _tmp$5;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$5 = _ok._0;
    } else {
      return _bind$6;
    }
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
  }
  const v_content = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("TextDecoder");
    const _p$4 = "utf-8";
    v_content.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$4, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fatal", _1: true }], 1))]), "decode", [_cont_param]);
    v_content.val;
    return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
  });
  if (_bind$5.$tag === 1) {
    const _Ok = _bind$5;
    const _x = _Ok._0;
    if (_x.$tag === 1) {
      const _Some = _x;
      const _result = _Some._0;
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
    }
  } else {
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
    const _p$4 = "The task checkpoint must contain valid UTF-8 text.";
    const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$3, [_p$4]);
    let _tmp$4;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$4 = _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$4);
    let _tmp$5;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$5 = _ok._0;
    } else {
      return _bind$7;
    }
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
  }
  const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "parseTaskBatch"), [v_content.val, v_snapshot, v_valid_preset.val]);
  let v_csv;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    v_csv = _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "corrections")]);
  let _tmp$3;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$3 = _ok._0;
  } else {
    return _bind$7;
  }
  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$3, "length"))) {
    const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_inspect_csv_rows, [v_csv]);
    let v_rows;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      v_rows = _ok._0;
    } else {
      return _bind$8;
    }
    const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "corrections")]);
    let _tmp$4;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$4 = _ok._0;
    } else {
      return _bind$9;
    }
    const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_tmp$4);
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$11) {
        const item_45017 = _bind$12[_];
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(item_45017)), "errors"), "length"))) {
          const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(item_45017)), "errors");
          const _p$4 = " ";
          const _bind$13 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "join", [_p$4]);
          let _tmp$8;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _tmp$8 = _ok._0;
          } else {
            return _bind$13;
          }
          const _bind$14 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$6, [_tmp$8]);
          let _tmp$9;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _tmp$9 = _ok._0;
          } else {
            return _bind$14;
          }
          const _bind$15 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$9);
          let _tmp$10;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _tmp$10 = _ok._0;
          } else {
            return _bind$15;
          }
          return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$10));
        }
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "csv", v_csv);
  const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "rows"), "length"));
  const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "corrections")]);
  let _tmp$5;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$5 = _ok._0;
  } else {
    return _bind$8;
  }
  const _p$4 = `Restored ${_tmp$4} task rows with ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$5, "length"))} corrected row(s). Inspect CSV tasks, select a row and review its fresh brief. Add task-only files again if needed. Nothing has been sent or marked complete.`;
  _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$4);
  return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true));
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS934(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      case 1: {
        const _$42$defer_try$47$1033 = _state$2;
        const _defer = _$42$defer_try$47$1033._1;
        const _err = _$42$defer_try$47$1033._0;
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
        const v_current = _State_2._4;
        const v_fail = _State_2._3;
        const v_search_generation = _State_2._2;
        const v_state = _State_2._1;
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
          const _p$2 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_search_generation.val);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$2, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open")))) {
            let _err$2;
            _L$2: {
              _L$3: {
                const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_fail, [_failure]);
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
              _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS163220_2adefer__try_2f1033(_err$2, _defer$2);
              continue _L;
            }
          }
        }
        const _bind$4 = _defer$2();
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16328State__0(_defer_result);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS935(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const v_workspace_id = _State_0._5;
      const v_current = _State_0._4;
      const v_search_generation = _State_0._3;
      const v_state = _State_0._2;
      const v_safe_path = _State_0._1;
      const _cont_param = _State_0._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_search_generation.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$2, () => {
        const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
        return _p$3;
      }), () => {
        const _p$3 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book"), "workspace_id"), v_workspace_id);
        return _p$3;
      }))) {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge7missing));
      }
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "contract");
      const _p$3 = "pages-search.v1";
      const _p$4 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$3, _p$3);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$4, () => {
        const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "ok"), true);
        return _p$5;
      }), () => {
        const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "workspace_id"), v_workspace_id);
        return _p$5;
      }), () => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "hits")]);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$4);
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$5);
      });
      let _tmp$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_tmp$4, () => {
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "hits");
        const _p$5 = (v_hit) => {
          const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_hit, "workspace_id"), v_workspace_id);
          return _p$6;
        };
        return _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$5, "some", [_p$5]);
      });
      let _tmp$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$5 = _ok._0;
      } else {
        return _bind$4;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$5)) {
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$5 = "Knowledge search returned an unavailable or mismatched Book scope.";
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$6, [_p$5]);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$7);
        let _tmp$8;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$8 = _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$8));
      }
      const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), []);
      let v_seen;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        v_seen = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "hits");
      const _p$5 = (v_hit) => {
        const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_path.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_hit, "path")]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$6, () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_seen, "has", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_hit, "path")])))) {
          return false;
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_seen, "add", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_hit, "path")]);
        return true;
      };
      const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$6, "filter", [_p$5]);
      let _tmp$7;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _tmp$7 = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$7, "slice", [0, 80]);
      let _tmp$8;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _tmp$8 = _ok._0;
      } else {
        return _bind$7;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "hits", _tmp$8);
      let _tmp$9;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "hits"), "length"))) {
        const _p$6 = "Choose the knowledge files to attach to each example.";
        _tmp$9 = _p$6;
      } else {
        const _p$6 = "No wiki or raw knowledge files matched.";
        _tmp$9 = _p$6;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _tmp$9);
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._7;
      const _cont = _State_1._6;
      const v_workspace_id = _State_1._5;
      const v_current = _State_1._4;
      const v_search_generation = _State_1._3;
      const v_state = _State_1._2;
      const v_safe_path = _State_1._1;
      const _cont_param = _State_1._0;
      const _p$2 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_cont_param, "ok"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$2)) {
        const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$3 = "Knowledge search is unavailable. Your selections are preserved.";
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$3, [_p$3]);
        let _tmp$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$4);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$5));
      }
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_cont_param, "json", []);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$3, (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS935(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16378State__0(_cont_param$2, v_safe_path, v_state, v_search_generation, v_current, v_workspace_id));
          let _bind$6;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _bind$6 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$6 === undefined) {
            return;
          } else {
            const _Some = _bind$6;
            const _payload = _Some;
            _cont(_payload);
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
        _tmp$2 = new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16378State__0(_payload, v_safe_path, v_state, v_search_generation, v_current, v_workspace_id);
        continue;
      } else {
        return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initialize(bindings) {
  const v_specialist_storage_key_for = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_contract = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_max_records = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_max_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_clone = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_unique = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_browser_storage = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_safe_path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_safe_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_valid_variant = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_valid_preset = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_parse_store = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_catalog_records = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_specialist_brief = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_create_specialist_controller = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_mounted = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_open_specialist_builder = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_receive_specialist_signal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const v_mount_specialist_builder = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
  const _p$2 = (v_lineage, v_record) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_lineage, "contract");
    const _p$3 = "moondesk.specialist-variant.v1";
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$3);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$4, () => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [v_lineage]);
      const _p$5 = (v_key) => {
        const _p$6 = "contract";
        const _p$7 = "source_id";
        const _p$8 = "source_revision";
        const _p$9 = "source_name";
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$6, _p$7, _p$8, _p$9]), "includes", [v_key]);
      };
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "every", [_p$5]);
    }), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_lineage, "source_id"), 128])), () => {
      const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lineage, "source_id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "id"));
      return _p$5;
    }), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isSafeInteger", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_lineage, "source_revision")])), () => {
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lineage, "source_revision"), 1, ">=");
      return _p$5;
    }), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_lineage, "source_name"), 100]));
  };
  v_valid_variant.val = _p$2;
  const _p$3 = (v_record) => {
    const _p$4 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "contract"), v_contract.val);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$4, () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "id"), 128])), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isSafeInteger", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "revision")])), () => {
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "revision"), 1, ">=");
      return _p$5;
    }), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "name"), 100])), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "purpose")])), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "example")])), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "book"), "workspace_id"), 512])), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "book"), "book_id"), 512])), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "book"), "version"), 128])), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "book"), "name"), 256])), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "capabilities")])), () => {
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "capabilities"), "length"), 16, "<=");
      return _p$5;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "capabilities");
      const _p$5 = (v_value) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [v_value, 128]);
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "every", [_p$5]);
    }), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "knowledge_paths")])), () => {
      const _p$5 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "knowledge_paths"), "length"), 20, "<=");
      return _p$5;
    }), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "knowledge_paths"), "every", [v_safe_path.val])), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
      const _p$5 = "imported_from";
      const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "hasOwn", [v_record, _p$5]));
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$6, () => _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "validImportSource"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "imported_from")]), () => {
        const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "imported_from"), "source_id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "id"));
        return _p$7;
      }));
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
      const _p$5 = "variant";
      const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "hasOwn", [v_record, _p$5]));
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$6, () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_valid_variant.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "variant"), v_record]));
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
      const _p$5 = "task_form";
      const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "hasOwn", [v_record, _p$5]));
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$6, () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "validTaskForm"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "task_form")]));
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
      const _p$5 = "composition";
      const _p$6 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "hasOwn", [v_record, _p$5]));
      return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$6, () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "validComposition"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "composition"), v_record]));
    });
  };
  v_valid_preset.val = _p$3;
  const _p$4 = (v_raw) => {
    const _p$5 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_raw);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$5)) {
      return _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    }
    const _p$6 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_raw, "length"), 2000000, ">");
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$6)) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$7 = "Saved specialists exceed the local size limit.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$7]));
    }
    const v_data = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [v_raw]);
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "contract");
    const _p$7 = "moondesk.specialist-library.v1";
    const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$7);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$8, () => {
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "records")]));
      return _p$9;
    }), () => {
      const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "records"), "length"), v_max_records.val, ">");
      return _p$9;
    }), () => {
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "records"), "every", [v_valid_preset.val]));
      return _p$9;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "records");
      const _p$9 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id");
      const _p$10 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "map", [_p$9])]), "size"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "records"), "length"));
      return _p$10;
    }))) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$9 = "Saved specialists could not be read. Existing storage was left unchanged.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$9]));
    }
    return _M0FP36vectie14moondesk_2dweb6bridge3get(v_data, "records");
  };
  v_parse_store.val = _p$4;
  const _p$5 = (v_payload) => {
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "contract_id");
    const _p$6 = "moonsuite.agent-catalog.v1";
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$2, _p$6);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$7, () => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "ok"), true);
      return _p$8;
    }), () => {
      const _p$8 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "agents")]));
      return _p$8;
    }))) {
      const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$8 = "Installed MoonBooks could not be verified.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$3, [_p$8]));
    }
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "agents");
    const _p$8 = (v_item) => {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "contract_id");
      const _p$9 = "moonsuite.agent-passport.v1";
      const _p$10 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$4, _p$9);
      return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$10, () => {
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "source_kind");
        const _p$11 = "moonbook";
        const _p$12 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$5, _p$11);
        return _p$12;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "workspace_id"), 512])), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "book_id"), 512])), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "version"), 128])), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "name"), 256])), () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "capabilities")])), () => {
        const _p$11 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "capabilities"), "length"), 16, "<=");
        return _p$11;
      }), () => {
        const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "capabilities");
        const _p$11 = (v_value) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [v_value, 128]);
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "every", [_p$11]);
      });
    };
    const v_records = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "filter", [_p$8]);
    const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_records, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_payload, "agents"), "length"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
      const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$10 = "Installed MoonBook catalog contains an invalid passport.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_p$10]));
    }
    const _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge6global("Set");
    const _p$10 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "workspace_id");
    const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$4, [_M0FP36vectie14moondesk_2dweb6bridge4call(v_records, "map", [_p$10])]), "size"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_records, "length"));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
      const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$12 = "Installed MoonBook identities are ambiguous.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$5, [_p$12]));
    }
    return v_records;
  };
  v_catalog_records.val = _p$5;
  const _p$6 = (v_preset, v_task) => {
    const _p$7 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_valid_preset.val, [v_preset]));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$7)) {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
      const _p$8 = "Complete the specialist before preparing a trial.";
      return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$8]));
    }
    const _p$8 = `Specialist: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "name"))} (revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "revision"))})`;
    const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$8]);
    const _tmp$3 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    let _tmp$4;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "imported_from"))) {
      const _p$9 = `Imported definition: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "imported_from"), "source_name"))} · original revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "imported_from"), "source_revision"))}. File provenance is unverified; this is an independent local creator.`;
      _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$9]);
    } else {
      _tmp$4 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    }
    const _tmp$5 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "from", [_tmp$4]);
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
    let _tmp$7;
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "variant"))) {
      const _p$9 = `Variant source: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "variant"), "source_name"))} [${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "variant"), "source_id"))}] · saved revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "variant"), "source_revision"))}. This is an independently edited copy; knowledge references remain live.`;
      _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$9]);
    } else {
      _tmp$7 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
    }
    const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "from", [_tmp$7]);
    const _p$9 = `Purpose:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "purpose"))}`;
    const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$9]);
    const _p$10 = `Representative task:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge8or__else(v_task, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "example")))}`;
    const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$10]);
    const _p$11 = `Selected MoonBook: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "book"), "name"))} [${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "book"), "book_id"))}] version ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "book"), "version"))}`;
    const _tmp$11 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$11]);
    const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "capabilities");
    const _p$12 = ", ";
    const _p$13 = `Preferred capabilities: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "join", [_p$12]), () => {
      const _p$14 = "Ordinary Book chat";
      return _p$14;
    }))}`;
    const _tmp$13 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$13]);
    const _tmp$14 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "knowledge_paths");
    const _p$14 = (v_path) => {
      const _p$15 = "@";
      return _M0FP36vectie14moondesk_2dweb6bridge3add(_p$15, v_path);
    };
    const _tmp$15 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$14, "map", [_p$14]);
    const _p$15 = "\n";
    const _p$16 = `Selected knowledge references:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$15, "join", [_p$15]), () => {
      const _p$17 = "(No additional files selected)";
      return _p$17;
    }))}`;
    const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$16]);
    const _tmp$17 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "composition")) ? _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "compositionInstructions"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "composition")])]) : _M0FP36vectie14moondesk_2dweb6bridge4list([])]);
    const _p$17 = "Use the selected knowledge references where relevant. Preserve source links and distinguish facts from inference. Report missing or changed sources.";
    const _tmp$18 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$17]);
    const _p$18 = "This brief expresses task preferences. It grants no tools, access, external effects, or recurring work. Existing Book context and runtime permissions still apply.";
    const _tmp$19 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$2, _tmp$5, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$13, _tmp$16, _tmp$17, _tmp$18, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$18])]));
    const _p$19 = "\n\n";
    return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$19, "join", [_p$19]);
  };
  v_specialist_brief.val = _p$6;
  const _p$7 = (arg_0) => {
    const group_6749 = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_scope = _M0FP36vectie14moondesk_2dweb6bridge3get(group_6749, "scope");
    const v_request = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(group_6749, "fetch"), () => _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "fetch"), "bind", [_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis")]));
    const v_storage = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(group_6749, "storage"), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_browser_storage.val, []));
    const v_dispatch = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(group_6749, "dispatch"), () => {
      const _p$8 = (v_args) => {
        const _p$9 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "__moondeskWorkspaceFeaturesDispatch"));
        const _p$10 = "function";
        const _p$11 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$9, _p$10);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$11)) {
          const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$12 = "The chat bridge is unavailable. Reload Desk before trying again.";
          return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$12]));
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "__moondeskWorkspaceFeaturesDispatch", _M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_args])]));
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge8variadic(_p$8);
    });
    const v_id = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(group_6749, "id"), () => {
      const _p$8 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "crypto"), "randomUUID", []);
      return _p$8;
    });
    const v_changed = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(group_6749, "changed"), () => {
      const _p$8 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
      return _p$8;
    });
    const v_api = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_storage_key = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_specialist_storage_key_for.val, [v_scope]);
    const _tmp$2 = { _0: "open", _1: false };
    const _tmp$3 = { _0: "loading", _1: false };
    const _tmp$4 = { _0: "searching", _1: false };
    const _tmp$5 = { _0: "preparing", _1: false };
    const _tmp$6 = { _0: "records", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) };
    const _tmp$7 = { _0: "agents", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) };
    const _tmp$8 = { _0: "hits", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) };
    const _tmp$9 = { _0: "draft", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value };
    const _tmp$10 = { _0: "created", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value };
    const _tmp$11 = { _0: "editing", _1: true };
    const _p$8 = "";
    const _tmp$12 = { _0: "status", _1: _p$8 };
    const _p$9 = "";
    const _tmp$13 = { _0: "storage_error", _1: _p$9 };
    const _p$10 = "";
    const _tmp$14 = { _0: "pending", _1: _p$10 };
    const _p$11 = "";
    const _tmp$15 = { _0: "prepared", _1: _p$11 };
    const _tmp$16 = { _0: "taskValues", _1: _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)) };
    const _p$12 = "";
    const _tmp$17 = { _0: "taskPreview", _1: _p$12 };
    const _tmp$18 = { _0: "csv", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value };
    const _tmp$19 = { _0: "csvLoading", _1: false };
    const _tmp$20 = { _0: "portableImport", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value };
    const _tmp$21 = { _0: "importLoading", _1: false };
    const _tmp$22 = { _0: "taskFiles", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) };
    const _tmp$23 = { _0: "taskFileLoading", _1: false };
    const _tmp$24 = { _0: "stageReplacement", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value };
    const _tmp$25 = { _0: "refinement", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value };
    const _tmp$26 = { _0: "stageJourney", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value };
    const _p$13 = "";
    const v_state = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, _tmp$24, _tmp$25, _tmp$26, { _0: "stageTask", _1: _p$13 }], 26));
    const v_base_record = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge11null__value);
    const v_store_snapshot = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge11null__value);
    const v_generation = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_search_generation = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_try_generation = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_csv_generation = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_import_generation = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_task_file_generation = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _p$14 = () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_changed, [v_state]);
    const v_notify = _p$14;
    const _p$15 = (v_error) => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_error, "message"), () => {
        const _p$16 = "This action could not be completed.";
        return _p$16;
      }));
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return false;
    };
    const v_fail = _p$15;
    const _p$16 = () => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [v_scope, 8192]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$17, () => {
          const _p$18 = "[\"\",\"\",\"\"]";
          const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_scope, _p$18);
          return _p$19;
        }))) {
          const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$18 = "The Desk library scope is not ready. Refresh Pack Home before building a specialist.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$18])));
        }
        const _p$18 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_storage);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
          const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$19 = "Browser storage is unavailable. You can create and try, but saving is unavailable.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$19])));
        }
        v_store_snapshot.val = _M0FP36vectie14moondesk_2dweb6bridge4call(v_storage, "getItem", [v_storage_key]);
        v_store_snapshot.val;
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "records", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_parse_store.val, [v_store_snapshot.val]));
        const _p$19 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "storage_error", _p$19);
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
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "storage_error", _M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message"));
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "records", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_read_store = _p$16;
    const _p$17 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _p$18 = "/api/desktop/agents";
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_request, [_p$18]);
      let _tmp$27;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$27 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$27, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12208State__1(_cont_param, v_catalog_records, _cont, _err_cont));
          let _tmp$28;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$28 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$29 = _tmp$28;
          if (_tmp$29.$tag === 1) {
            const _Some = _tmp$29;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$28;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$28 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$29 = _tmp$28;
      if (_tmp$29.$tag === 1) {
        const _Some = _tmp$29;
        const _payload = _Some._0;
        return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS919(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12208State__1(_payload, v_catalog_records, _cont, _err_cont));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    const v_load_catalog = _p$17;
    const _p$18 = () => {
      const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "agents");
      const _p$19 = (v_item) => {
        const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "workspace_id"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book"), "workspace_id"));
        return _p$20;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "find", [_p$19]);
    };
    const v_selected_agent = _p$18;
    const _p$19 = (v_preset) => {
      const _p$20 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [v_scope, 8192]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$20, () => {
        const _p$21 = "[\"\",\"\",\"\"]";
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_scope, _p$21);
        return _p$22;
      }))) {
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$21 = "The Desk library scope is not ready. Refresh Pack Home first.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$21]));
      }
      const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "agents");
      const _p$21 = (v_item) => {
        const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "workspace_id"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "book"), "workspace_id"));
        return _p$22;
      };
      const v_agent = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "find", [_p$21]);
      const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_agent);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$22, () => {
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_agent, "status");
        const _p$23 = "ready";
        const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$28, _p$23);
        return _p$24;
      }))) {
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$23 = "This MoonBook is unavailable. Choose a ready Book before trying or saving.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$28, [_p$23]));
      }
      const _p$23 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_agent, "book_id"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "book"), "book_id"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$23, () => {
        const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_agent, "version"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "book"), "version"));
        return _p$24;
      }))) {
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$24 = "The MoonBook identity or version changed. Revise and reselect it before trying or saving.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$28, [_p$24]));
      }
      const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_preset, "capabilities");
      const _p$24 = (v_value) => {
        const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_agent, "capabilities"), "includes", [v_value]));
        return _p$25;
      };
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "some", [_p$24]))) {
        const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$25 = "A selected capability is no longer declared. Revise the selection.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$29, [_p$25]));
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_validate_book = _p$19;
    const _p$20 = () => {
      v_csv_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_csv_generation.val, 1);
      v_csv_generation.val;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "csv", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "csvLoading", false);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_reset_csv = _p$20;
    const _p$21 = () => {
      v_import_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_import_generation.val, 1);
      v_import_generation.val;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "portableImport", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "importLoading", false);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_reset_import = _p$21;
    const _p$22 = () => {
      const _p$23 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "taskPreview", _p$23);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"))) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), "inspected", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), "selected", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_invalidate_file_previews = _p$22;
    const _p$23 = () => {
      v_task_file_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_task_file_generation.val, 1);
      v_task_file_generation.val;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "taskFileLoading", false);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "taskFiles", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_invalidate_file_previews, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_reset_files = _p$23;
    const _p$24 = (v_preset, v_task) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "withTaskFiles"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_specialist_brief.val, [v_preset, v_task]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFiles")]);
    const v_task_brief = _p$24;
    const _p$25 = (v_csv, arg_1) => {
      const v_corrections = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "corrections"));
      const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "inspectTaskCsv"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "creator"), "task_form"), v_csv, _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "mapping"), v_corrections]);
      const _p$26 = (v_row) => {
        const _p$27 = "";
        const v_brief = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$27);
        const _p$28 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors"), "length"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$28)) {
          const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
            v_brief.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_task_brief, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv, "creator"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "task")]);
            v_brief.val;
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
            _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors"), "push", [_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message")]);
          }
          const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_brief.val, "length"), 48000, ">");
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$29)) {
            const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors");
            const _p$30 = "The filled brief exceeds the 48,000-character chat limit.";
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "push", [_p$30]);
            const _p$31 = "";
            v_brief.val = _p$31;
            v_brief.val;
          }
        }
        const object_10729 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_10729, v_row]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_10729, "brief", v_brief.val);
        return object_10729;
      };
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "map", [_p$26]);
    };
    const v_inspect_csv_rows = _p$25;
    const _p$26 = () => {
      const v_creator = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created");
      const _p$27 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_creator, "task_form"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$27, () => {
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
        const _p$28 = (v_record) => {
          const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_record]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_creator]));
          return _p$29;
        };
        const _p$29 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "some", [_p$28]));
        return _p$29;
      }))) {
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$28 = "Choose an unchanged saved creator with a task form, or save this revision first.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$28]));
      }
      const _p$28 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_storage);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$28, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "storage_error")), () => {
        const _p$29 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(v_storage, "getItem", [v_storage_key]), v_store_snapshot.val);
        return _p$29;
      }))) {
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$29 = "Saved creators changed or storage is unavailable. Close and reopen before restoring a checkpoint; your current batch is kept.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$29]));
      }
      return v_creator;
    };
    const v_saved_task_creator = _p$26;
    const _p$27 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageJourney", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      const _p$28 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageTask", _p$28);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageReplacement", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reset_files, []);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reset_import, []);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "taskValues", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const _p$29 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "taskPreview", _p$29);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reset_csv, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_reset_task = _p$27;
    const _p$28 = () => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")))) {
        return false;
      }
      const _p$29 = "";
      const _tmp$27 = { _0: "name", _1: _p$29 };
      const _p$30 = "";
      const _tmp$28 = { _0: "purpose", _1: _p$30 };
      const _p$31 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "draft", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$27, _tmp$28, { _0: "example", _1: _p$31 }, { _0: "book", _1: _M0FP36vectie14moondesk_2dweb6bridge11null__value }, { _0: "capabilities", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }, { _0: "knowledge_paths", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 6)));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "created", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "editing", true);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reset_task, []);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "hits", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      const _p$32 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "prepared", _p$32);
      const _p$33 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$33);
      v_base_record.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_base_record.val;
      v_search_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_search_generation.val, 1);
      v_search_generation.val;
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const v_new_draft = _p$28;
    const _p$29 = (v_preset, v_prepared_prompt) => {
      const v_preset$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_preset);
      return _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
        const _p$30 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$30, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
        }
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_clone.val, [v_preset$2.val]);
        let _tmp$27;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$27 = _ok._0;
        } else {
          return _bind$3;
        }
        v_preset$2.val = _tmp$27;
        v_preset$2.val;
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "preparing", true);
        const _p$31 = "Checking the Book before preparing your example…";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$31);
        v_try_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_try_generation.val, 1);
        const v_current = v_try_generation.val;
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_load_catalog, []);
          let _tmp$28;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$28 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$28, (_cont_param) => {
            let _err;
            _L: {
              const _bind$8 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12528State__0(_cont_param, v_clone, v_scope, v_dispatch, v_id, v_state, v_try_generation, v_validate_book, v_prepared_prompt, v_preset$2, v_current));
              let _bind$9;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _bind$9 = _ok._0;
              } else {
                const _err$2 = _bind$8;
                _err = _err$2._0;
                break _L;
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
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$29;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$29 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$30 = _tmp$29;
          if (_tmp$30.$tag === 1) {
            const _Some = _tmp$30;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS921(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12528State__0(_payload, v_clone, v_scope, v_dispatch, v_id, v_state, v_try_generation, v_validate_book, v_prepared_prompt, v_preset$2, v_current));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err;
          _L: {
            const _bind$6 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12488State__0(_cont_param, v_state, v_try_generation, v_fail, v_current));
            let _tmp$28;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$28 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L;
            }
            const _tmp$29 = _tmp$28;
            if (_tmp$29.$tag === 1) {
              const _Some = _tmp$29;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _bind$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _bind$6 = _ok._0;
        } else {
          return _bind$5;
        }
        if (_bind$6 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$6;
          const _payload = _Some;
          return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS920(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12488State__0(_payload, v_state, v_try_generation, v_fail, v_current));
        }
      });
    };
    const v_prepare_brief = _p$29;
    const _p$30 = (v_index, v_source_id) => {
      const v_draft = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_stages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_draft.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft");
      v_stages.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_draft.val, "composition"), "stages");
      const _p$31 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isInteger", [v_index]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$31, () => {
        const _p$32 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)));
        return _p$32;
      }))) {
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$32 = "Choose an existing stage to replace.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$32]));
      }
      const _p$32 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_storage);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$32, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "storage_error")), () => {
        const _p$33 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(v_storage, "getItem", [v_storage_key]), v_store_snapshot.val);
        return _p$33;
      }))) {
        const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$33 = "Saved specialists changed or storage is unavailable. Close and reopen before reviewing a replacement; your draft is kept.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$27, [_p$33]));
      }
      const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
      const _p$33 = (v_record) => {
        const _p$34 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "id"), v_source_id);
        return _p$34;
      };
      const v_source = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "find", [_p$33]);
      const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_source);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$34, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "composition")), () => {
        const _p$35 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_valid_preset.val, [v_source]));
        return _p$35;
      }))) {
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$35 = "Choose a saved single-stage specialist for the replacement.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$28, [_p$35]));
      }
      const _p$35 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "id"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$35, () => {
        const _tmp$28 = v_stages.val;
        const _p$36 = (v_stage, v_position) => {
          const _p$37 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_position, v_index);
          return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$37, () => {
            const _p$38 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "source"), "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "id"));
            return _p$38;
          });
        };
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$28, "some", [_p$36]);
      }))) {
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$36 = "This replacement would duplicate another stage or include the creator itself.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$28, [_p$36]));
      }
      const _p$36 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "sameCompositionBook"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_draft.val, "book"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "book")]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$36)) {
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$37 = "The replacement must use the same exact MoonBook and version. Your draft is unchanged.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$28, [_p$37]));
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_validate_book, [v_source]);
      const _p$37 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)), "source")]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_source]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$37)) {
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$38 = "This stage already uses that exact saved definition.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$28, [_p$38]));
      }
      const v_candidate = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [v_draft.val]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_candidate, "composition"), "stages"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)), "source", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [v_source]));
      const v_selections = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "compositionSelections"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_candidate, "composition")]);
      const _p$38 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selections, "knowledge_paths"), "length"), 20, ">");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$38, () => {
        const _p$39 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selections, "capabilities"), "length"), 16, ">");
        return _p$39;
      }))) {
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$39 = "The replacement would exceed 20 knowledge files or 16 capabilities. Your draft is unchanged.";
        return _M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$28, [_p$39]));
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [v_candidate, v_selections]);
      return v_candidate;
    };
    const v_replacement_draft = _p$30;
    const _tmp$27 = { _0: "state", _1: v_state };
    const _tmp$28 = { _0: "selectedAgent", _1: v_selected_agent };
    const _tmp$29 = { _0: "taskBrief", _1: v_task_brief };
    const _p$31 = (v_value) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "stageJourney")))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageTask", v_value);
      return true;
    };
    const _tmp$30 = { _0: "editStageTask", _1: _p$31 };
    const _p$32 = () => {
      const _p$33 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$33, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing")), () => {
        const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "composition"));
        return _p$34;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "stageJourney")))) {
        return false;
      }
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const v_task = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "stageTask"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "example"));
        const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [v_task]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$34)) {
          const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$35 = "Enter a task of up to 8,000 characters.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$31, [_p$35])));
        }
        const _tmp$31 = { _0: "creator", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created")]) };
        const _tmp$32 = { _0: "task", _1: v_task };
        const _tmp$33 = { _0: "files", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFiles")]) };
        const _tmp$34 = { _0: "index", _1: 0 };
        const _tmp$35 = { _0: "outputs", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) };
        const _p$35 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageJourney", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$31, _tmp$32, _tmp$33, _tmp$34, _tmp$35, { _0: "preview", _1: _p$35 }], 6)));
        const _p$36 = "Stage work keeps this task and its files in this page session. Prepare one stage, use ordinary Send, then paste the response you want to hand onward.";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$36);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$31 = { _0: "startStageJourney", _1: _p$32 };
    const _p$33 = (v_index) => {
      const v_run = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "stageJourney");
      const _p$34 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_run);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$34, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => {
        const _p$35 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isInteger", [v_index]));
        return _p$35;
      }), () => {
        const _p$35 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index, 0, "<");
        return _p$35;
      }), () => {
        const _p$35 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "creator"), "composition"), "stages"), "length"), ">=");
        return _p$35;
      }), () => {
        const _p$35 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "outputs"), "length"), ">");
        return _p$35;
      }))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_run, "index", v_index);
      const _p$35 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_run, "preview", _p$35);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$32 = { _0: "selectJourneyStage", _1: _p$33 };
    const _p$34 = (v_value) => {
      const v_run = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "stageJourney");
      const _p$35 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_run);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$35, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")))) {
        return false;
      }
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const _p$36 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [v_value]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$36)) {
          const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$37 = "Paste the observed stage response, up to 8,000 characters.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$33, [_p$37])));
        }
        const _p$37 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "outputs"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "index"))), v_value);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$37)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_run, "outputs", _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "outputs"), "slice", [0, _M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "index")]));
          _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "outputs"), "push", [v_value]);
          const _p$38 = "";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_run, "preview", _p$38);
        }
        const _p$38 = "Response recorded as operator-provided text. Later responses were cleared if this handoff changed. Select the next stage when ready.";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$38);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$33 = { _0: "recordStageOutput", _1: _p$34 };
    const _p$35 = () => {
      const v_run = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "stageJourney");
      const _p$36 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_run);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$36, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")))) {
        return false;
      }
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const v_task = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const v_stage = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "creator"), "composition"), "stages"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "index")));
        const _p$37 = `Original composed task:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "task"))}`;
        const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$37]);
        const _p$38 = `Composition: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "creator"), "name"))} revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "creator"), "revision"))}; stage ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "index"), 1))} of ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "creator"), "composition"), "stages"), "length"))}.`;
        const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$38]);
        const _p$39 = `Overall purpose:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "creator"), "purpose"))}`;
        const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$39]);
        const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
        let _tmp$38;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "index"))) {
          const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "outputs");
          const _p$40 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "index")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
          const _p$41 = `Previous stage response (operator-provided text):\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$39, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$40)))}`;
          _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$41]);
        } else {
          _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge4list([]);
        }
        const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$37, "from", [_tmp$38]);
        const _p$40 = `Required output / handoff:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "handoff"))}`;
        const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$40]);
        const _p$41 = "Perform only this stage. The operator will review and carry the response to the next stage.";
        const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$34, _tmp$35, _tmp$36, _tmp$39, _tmp$40, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$41])]));
        const _p$42 = "\n\n";
        v_task.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$41, "join", [_p$42]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_run, "preview", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "withTaskFiles"), [_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_specialist_brief.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "source"), v_task.val]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "files")]));
        const _p$43 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "preview"), "length"), 48000, ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$43)) {
          const _p$44 = "";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_run, "preview", _p$44);
          const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$45 = "This stage brief exceeds the 48,000-character chat limit. Shorten the task or recorded handoff.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$42, [_p$45])));
        }
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$34 = { _0: "previewJourneyStage", _1: _p$35 };
    const _p$36 = () => {
      const v_run = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "stageJourney");
      const _p$37 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_run);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$37, () => {
        const _p$38 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "preview"));
        return _p$38;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")))) {
        return false;
      }
      return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare_brief, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "creator"), "composition"), "stages"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "index"))), "source"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "preview")]);
    };
    const _tmp$35 = { _0: "prepareJourneyStage", _1: _p$36 };
    const _p$37 = () => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageJourney", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      const _p$38 = "Stage work cleared from this page session.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$38);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$36 = { _0: "finishStageJourney", _1: _p$37 };
    const _p$38 = (v_index) => {
      const _p$39 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$39, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "loading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), "editor")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), "resultEditor")))) {
        return false;
      }
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const group_18451 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "beginTaskRefinement"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), v_index, v_specialist_brief.val]);
        const v_draft = _M0FP36vectie14moondesk_2dweb6bridge3get(group_18451, "draft");
        const v_context = _M0FP36vectie14moondesk_2dweb6bridge3get(group_18451, "context");
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "refinement", v_context);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "draft", v_draft);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "created", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "editing", true);
        v_base_record.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
        v_base_record.val;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reset_import, []);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "hits", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        const _p$40 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "prepared", _p$40);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "searching", false);
        v_search_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_search_generation.val, 1);
        v_search_generation.val;
        const _p$41 = "Write a concrete correction in Purpose, then Create specialist. This independent variant keeps the original creator and observation; retry uses the exact captured task and task files.";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$41);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$37 = { _0: "improveTaskCreator", _1: _p$38 };
    const _p$39 = () => {
      const _p$40 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$40, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing")), () => {
        const _p$41 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"));
        return _p$41;
      }), () => {
        const _p$41 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"));
        return _p$41;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")))) {
        return false;
      }
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const v_prompt = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "refinedTaskBrief"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), v_specialist_brief.val]);
        const _p$41 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_prompt, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"), "preview"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$41)) {
          const _tmp$38 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$42 = "The corrected brief changed. Revise and create it again before retrying.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$38, [_p$42])));
        }
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare_brief, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), v_prompt]));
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$38 = { _0: "prepareRefinedTask", _1: _p$39 };
    const _p$40 = () => {
      const v_source = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _p$41 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$41, () => {
        const _p$42 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"));
        return _p$42;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")))) {
        return false;
      }
      v_source.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"), "source");
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "created", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [v_source.val]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "draft", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [v_source.val]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "editing", false);
      v_base_record.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_source.val]);
      v_base_record.val;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "refinement", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "hits", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      const _p$42 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "prepared", _p$42);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "searching", false);
      v_search_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_search_generation.val, 1);
      v_search_generation.val;
      const _p$43 = "Returned to the original observation batch. Saved variants are kept; unsaved correction edits were discarded.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$43);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$39 = { _0: "returnToTaskObservations", _1: _p$40 };
    const _p$41 = () => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const v_rows = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect_csv_rows, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv")]);
        const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), "observations"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        const _p$42 = (v_item) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "sameObservedTask"), [v_item, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "row_index")))]);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$40, "map", [_p$42]));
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
        const _tmp$40 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), "observations"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        const _p$42 = () => false;
        return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$40, "map", [_p$42]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$40 = { _0: "taskObservationStatuses", _1: _p$41 };
    const _p$42 = (v_index) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const v_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        v_csv.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv");
        const _p$43 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$43, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing")), () => {
          const _p$44 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_csv.val);
          return _p$44;
        }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "resultEditor")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false);
        }
        const v_row = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect_csv_rows, [v_csv.val]), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index));
        const _p$44 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_row);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$44, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors"), "length")), () => {
          const _p$45 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "selected"), v_index);
          return _p$45;
        }), () => {
          const _p$45 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "brief"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)), "brief"));
          return _p$45;
        }))) {
          const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$45 = "Inspect and select a valid current task before recording its response.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$41, [_p$45])));
        }
        const _tmp$41 = v_csv.val;
        const _tmp$42 = { _0: "index", _1: v_index };
        const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "captureTaskObservation");
        const _tmp$44 = v_csv.val;
        const _p$45 = "placeholder";
        const _p$46 = "";
        const _tmp$45 = { _0: "binding", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$43, [_tmp$44, v_index, v_row, _p$45, _p$46]) };
        const _p$47 = "";
        const _tmp$46 = { _0: "output", _1: _p$47 };
        const _p$48 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$41, "resultEditor", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$42, _tmp$45, _tmp$46, { _0: "notes", _1: _p$48 }], 4)));
        const _p$49 = "Paste the response you observed separately. Saving records your observation, not a verified run or successful completion.";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$49);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$41 = { _0: "beginTaskObservation", _1: _p$42 };
    const _p$43 = (v_key, v_value) => {
      const v_editor = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), "resultEditor");
      const _p$44 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$44, () => {
        const _p$45 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_editor);
        return _p$45;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => {
        const _p$45 = "output";
        const _p$46 = "notes";
        const _p$47 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$45, _p$46]), "includes", [v_key]));
        return _p$47;
      }), () => {
        const _p$45 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_value);
        const _p$46 = "string";
        const _p$47 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$45, _p$46);
        return _p$47;
      }))) {
        return false;
      }
      const _p$45 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskResultLimits"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key)), ">");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$45)) {
        const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$46 = `Keep ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_key)} within ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskResultLimits"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key)))} characters. The prior text is kept.`;
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$42, [_p$46])]);
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_editor, _M0FP36vectie14moondesk_2dweb6bridge4text(v_key), v_value);
      const _p$46 = "Observation edited locally; save it before exporting.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$46);
      return true;
    };
    const _tmp$42 = { _0: "editTaskObservation", _1: _p$43 };
    const _p$44 = () => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const v_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        v_csv.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv");
        const v_editor = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "resultEditor");
        const _p$45 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$45, () => {
          const _p$46 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_editor);
          return _p$46;
        }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false);
        }
        const v_row = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect_csv_rows, [v_csv.val]), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "index")));
        const _p$46 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "sameObservedTask"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "binding"), v_csv.val, v_row]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$46)) {
          const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$47 = "The task changed while this observation was being edited. Your response is kept. Restore the exact inputs/files or cancel and select the intended task again.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$43, [_p$47])));
        }
        const v_observation = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "captureTaskObservation"), [v_csv.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "index"), v_row, _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "output"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_editor, "notes")]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "observations", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "appendTaskObservation"), [v_csv.val, v_observation]));
        const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "observationFiles", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "observationFiles"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
        const _p$47 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "observations"), "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$43, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$47), _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFiles")]));
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "resultEditor", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "exploreTaskRows"), [v_csv.val]), "entries");
        const _p$48 = (v_entry) => {
          const _p$49 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "index"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "selected"));
          return _p$49;
        };
        const _p$49 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$44, "some", [_p$48]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$49)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "selected", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        }
        const _p$50 = `Recorded operator observation ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "observations"), "length"))}. No task was sent, marked successful or accepted as Book knowledge.`;
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$50);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$43 = { _0: "saveTaskObservation", _1: _p$44 };
    const _p$45 = () => {
      const _p$46 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$46, () => {
        const _p$47 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), "resultEditor"));
        return _p$47;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), "resultEditor", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      const _p$47 = "Unfinished observation cancelled; saved observations are kept.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$47);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$44 = { _0: "cancelTaskObservation", _1: _p$45 };
    const _p$46 = (v_format, v_deliver) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const _p$47 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$47, () => _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"), () => {
          const _p$48 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"));
          return _p$48;
        })), () => {
          const _p$48 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"));
          return _p$48;
        }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false);
        }
        const v_rows = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
          v_rows.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect_csv_rows, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv")]);
          v_rows.val;
          return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
        });
        if (_bind$4.$tag === 1) {
          const _Ok = _bind$4;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result);
          }
        } else {
          const _Err = _bind$4;
          const _failure = _Err._0;
          const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), "rows");
          const _p$48 = () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "errors", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(_failure, "message")]) }], 1));
          v_rows.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$45, "map", [_p$48]);
          v_rows.val;
        }
        const v_packet = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "exportTaskResults"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), v_rows.val, v_format, v_valid_preset.val]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_deliver)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_deliver, [v_packet]);
        }
        let _tmp$45;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_deliver)) {
          const _p$48 = "Task results download requested. Check browser downloads. It contains operator responses, captured task inputs and complete briefs, including selected task-file text. JSON/Markdown preserve exact text; CSV text cells are JSON literals to prevent formula execution.";
          _tmp$45 = _p$48;
        } else {
          const _p$48 = "Task results prepared from operator observations.";
          _tmp$45 = _p$48;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _tmp$45);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_packet);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$45 = { _0: "exportTaskResults", _1: _p$46 };
    const _p$47 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "open", true);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_read_store, []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _p$48 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$48)) {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_new_draft, []);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "loading", true);
      v_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_generation.val, 1);
      const v_current = v_generation.val;
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _defer = () => {
        const _p$49 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_generation.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$49)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "loading", false);
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_load_catalog, []);
          let _tmp$46;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$46 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$46, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$8 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12958State__0(_cont_param, v_state, v_generation, v_current));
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
          let _tmp$47;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$47 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$48 = _tmp$47;
          if (_tmp$48.$tag === 1) {
            const _Some = _tmp$48;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS923(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12958State__0(_payload, v_state, v_generation, v_current));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$6 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12908State__2(_cont_param, v_state, v_generation, v_fail, v_current, _defer));
            let _tmp$46;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$46 = _ok._0;
            } else {
              const _err$3 = _bind$6;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$47 = _tmp$46;
            if (_tmp$47.$tag === 1) {
              const _Some = _tmp$47;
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
            const _bind$6 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS129019_2adefer__try_2f796(_cont_param, _defer));
            let _tmp$46;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$46 = _ok._0;
            } else {
              const _err$3 = _bind$6;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$47 = _tmp$46;
            if (_tmp$47.$tag === 1) {
              const _Some = _tmp$47;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _bind$6 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$6 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$6;
          const _payload = _Some;
          return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS12908State__2(_payload, v_state, v_generation, v_fail, v_current, _defer));
        }
      }
      return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS922(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS129019_2adefer__try_2f796(_err, _defer));
    });
    const _tmp$46 = { _0: "open", _1: _p$47 };
    const _p$48 = () => {
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageReplacement", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "open", false);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "preparing", false);
      const _p$49 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "pending", _p$49);
      v_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_generation.val, 1);
      v_generation.val;
      v_search_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_search_generation.val, 1);
      v_search_generation.val;
      v_try_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_try_generation.val, 1);
      v_try_generation.val;
      v_csv_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_csv_generation.val, 1);
      v_csv_generation.val;
      v_import_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_import_generation.val, 1);
      v_import_generation.val;
      v_task_file_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_task_file_generation.val, 1);
      v_task_file_generation.val;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "taskFileLoading", false);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "csvLoading", false);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "importLoading", false);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$47 = { _0: "close", _1: _p$48 };
    const _tmp$48 = { _0: "newDraft", _1: v_new_draft };
    const _p$49 = (v_source_id, v_deliver) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const _p$50 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$50, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")))) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false);
        }
        const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
        const _p$51 = (v_record) => {
          const _p$52 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "id"), v_source_id);
          return _p$52;
        };
        const v_source = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$49, "find", [_p$51]);
        const _p$52 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_source);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$52)) {
          const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$53 = "Choose a saved creator revision to export.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$50, [_p$53])));
        }
        const _p$53 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_storage);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$53, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "storage_error")), () => {
          const _p$54 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(v_storage, "getItem", [v_storage_key]), v_store_snapshot.val);
          return _p$54;
        }))) {
          const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$54 = "Saved creators changed or storage is unavailable. Close and reopen before exporting.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$50, [_p$54])));
        }
        const v_packet = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "exportCreator"), [v_source, v_valid_preset.val]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_deliver)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_deliver, [v_packet]);
        }
        let _tmp$50;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_deliver)) {
          const _p$54 = "Local download requested. Check your browser downloads. Only the selected saved definition is included; reference file contents and task inputs are excluded.";
          _tmp$50 = _p$54;
        } else {
          const _p$54 = "Portable definition prepared from the selected saved revision.";
          _tmp$50 = _p$54;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _tmp$50);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_packet);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$49 = { _0: "exportSaved", _1: _p$49 };
    const _p$50 = (v_file) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _p$51 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$51, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "loading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
      }
      v_import_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_import_generation.val, 1);
      const v_current = v_import_generation.val;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "portableImport", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "importLoading", true);
      const _p$52 = "Reading local creator definition…";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$52);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _defer = () => {
        const _p$53 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_import_generation.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$53)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "importLoading", false);
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _p$53 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_file);
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$53, () => {
            const _p$54 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "arrayBuffer"));
            const _p$55 = "function";
            const _p$56 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$54, _p$55);
            return _p$56;
          }), () => {
            const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isFinite", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "size")]);
            let _tmp$50;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$50 = _ok._0;
            } else {
              return _bind$6;
            }
            const _p$54 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$50);
            return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$54);
          });
          let _tmp$50;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$50 = _ok._0;
          } else {
            return _bind$5;
          }
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_tmp$50, () => {
            const _p$54 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "size"), 0, "<");
            return _p$54;
          }), () => {
            const _p$54 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "size"), _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "portableByteLimit"), ">");
            return _p$54;
          }))) {
            const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$54 = "Choose a UTF-8 creator JSON file no larger than 256 KiB.";
            const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$51, [_p$54]);
            let _tmp$52;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$52 = _ok._0;
            } else {
              return _bind$6;
            }
            const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$52);
            let _tmp$53;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$53 = _ok._0;
            } else {
              return _bind$7;
            }
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$53));
          }
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_file, "arrayBuffer", []);
          let _tmp$51;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$51 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$51, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$8 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13448State__1(_cont_param, bindings, v_text, v_valid_preset, v_specialist_brief, v_state, v_import_generation, v_load_catalog, v_file, v_current, _cont$2, _err_cont$2));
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
          let _tmp$52;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$52 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$53 = _tmp$52;
          if (_tmp$53.$tag === 1) {
            const _Some = _tmp$53;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13448State__1(_payload, bindings, v_text, v_valid_preset, v_specialist_brief, v_state, v_import_generation, v_load_catalog, v_file, v_current, _cont$2, _err_cont$2));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13398State__2(_cont_param, v_state, v_import_generation, v_fail, v_current, _defer));
            let _tmp$50;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$50 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$51 = _tmp$50;
            if (_tmp$51.$tag === 1) {
              const _Some = _tmp$51;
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
            const _bind$5 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS133919_2adefer__try_2f820(_cont_param, _defer));
            let _tmp$50;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$50 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$51 = _tmp$50;
            if (_tmp$51.$tag === 1) {
              const _Some = _tmp$51;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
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
        if (_bind$5 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS13398State__2(_payload, v_state, v_import_generation, v_fail, v_current, _defer));
        }
      }
      return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS924(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS133919_2adefer__try_2f820(_err, _defer));
    });
    const _tmp$50 = { _0: "importCreatorFile", _1: _p$50 };
    const _p$51 = (v_workspace) => {
      const v_pending = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "portableImport");
      const _p$52 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$52, () => {
        const _p$53 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_pending);
        return _p$53;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")))) {
        return false;
      }
      let _tmp$51;
      const _tmp$52 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "matchingCreatorBooks"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending, "creator"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "agents")]);
      const _p$53 = (v_agent) => {
        const _p$54 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_agent, "workspace_id"), v_workspace);
        return _p$54;
      };
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$52, "some", [_p$53]))) {
        _tmp$51 = v_workspace;
      } else {
        const _p$54 = "";
        _tmp$51 = _p$54;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_pending, "workspace", _tmp$51);
      const _p$54 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$54);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      const _p$55 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending, "workspace"));
      const _p$56 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$55);
      return _p$56;
    };
    const _tmp$51 = { _0: "chooseImportBook", _1: _p$51 };
    const _p$52 = () => {
      const _p$53 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$53, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reset_import, []);
      const _p$54 = "Creator import cancelled. Your current draft and saved creators are unchanged.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$54);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$52 = { _0: "cancelCreatorImport", _1: _p$52 };
    const _p$53 = () => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_pending = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "portableImport");
      const _p$54 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$54, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "loading")), () => {
        const _p$55 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_pending);
        return _p$55;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
      }
      v_import_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_import_generation.val, 1);
      const v_current = v_import_generation.val;
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskValues"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv")])]);
      let v_before;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v_before = _ok._0;
      } else {
        return _bind$3;
      }
      const _defer = () => {
        const _p$55 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_import_generation.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$55)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "importLoading", false);
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const v_agent = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
          const v_draft = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
          const _p$55 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending, "workspace"));
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$55)) {
            const _tmp$53 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$56 = "Choose an exact compatible installed Book before using this definition.";
            const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$53, [_p$56]);
            let _tmp$54;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$54 = _ok._0;
            } else {
              return _bind$5;
            }
            const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$54);
            let _tmp$55;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$55 = _ok._0;
            } else {
              return _bind$6;
            }
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$55));
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "importLoading", true);
          const _p$56 = "Rechecking the selected installed Book…";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$56);
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_load_catalog, []);
          let _tmp$53;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$53 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$53, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$8 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14158State__0(_cont_param, bindings, v_state, v_base_record, v_search_generation, v_import_generation, v_notify, v_validate_book, v_reset_task, v_pending, v_current, v_before, v_agent, v_draft));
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
          let _tmp$54;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$54 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$55 = _tmp$54;
          if (_tmp$55.$tag === 1) {
            const _Some = _tmp$55;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS927(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14158State__0(_payload, bindings, v_state, v_base_record, v_search_generation, v_import_generation, v_notify, v_validate_book, v_reset_task, v_pending, v_current, v_before, v_agent, v_draft));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14108State__2(_cont_param, v_state, v_import_generation, v_fail, v_current, _defer));
            let _tmp$53;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$53 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$54 = _tmp$53;
            if (_tmp$54.$tag === 1) {
              const _Some = _tmp$54;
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
            const _bind$5 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS141019_2adefer__try_2f845(_cont_param, _defer));
            let _tmp$53;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$53 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$54 = _tmp$53;
            if (_tmp$54.$tag === 1) {
              const _Some = _tmp$54;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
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
        if (_bind$5 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14108State__2(_payload, v_state, v_import_generation, v_fail, v_current, _defer));
        }
      }
      return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS141019_2adefer__try_2f845(_err, _defer));
    });
    const _tmp$53 = { _0: "useImportedCreator", _1: _p$53 };
    const _p$54 = (v_source_id) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")))) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false);
        }
        const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
        const _p$55 = (v_record) => {
          const _p$56 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "id"), v_source_id);
          return _p$56;
        };
        const v_source = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$54, "find", [_p$55]);
        const _p$56 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_source);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$56, () => {
          const _p$57 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_valid_preset.val, [v_source]));
          return _p$57;
        }))) {
          const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$57 = "Choose a saved specialist to create a variant.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$55, [_p$57])));
        }
        const v_draft = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [v_source]);
        _M0FP36vectie14moondesk_2dweb6bridge6remove(v_draft, "id");
        _M0FP36vectie14moondesk_2dweb6bridge6remove(v_draft, "revision");
        _M0FP36vectie14moondesk_2dweb6bridge6remove(v_draft, "contract");
        const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "name"), "slice", [0, 92]);
        const _p$57 = " variant";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_draft, "name", _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$55, _p$57));
        _M0FP36vectie14moondesk_2dweb6bridge6remove(v_draft, "imported_from");
        const _p$58 = "moondesk.specialist-variant.v1";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_draft, "variant", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract", _1: _p$58 }, { _0: "source_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "id") }, { _0: "source_revision", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "revision") }, { _0: "source_name", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "name") }], 4)));
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "draft", v_draft);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "created", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "editing", true);
        v_base_record.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
        v_base_record.val;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reset_task, []);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "hits", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        const _p$59 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "prepared", _p$59);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "searching", false);
        v_search_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_search_generation.val, 1);
        v_search_generation.val;
        const _p$60 = "Name and edit this independent variant, then create, try and save it. The saved source is unchanged.";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$60);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$54 = { _0: "forkSaved", _1: _p$54 };
    const _p$55 = () => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_new_draft, []);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "compositionContract") }, { _0: "stages", _1: _M0FP36vectie14moondesk_2dweb6bridge4list([]) }], 2)));
      const _p$56 = "Choose 2–4 saved single-stage specialists from the same Book and version, then define their outputs.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$56);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$55 = { _0: "newComposition", _1: _p$55 };
    const _p$56 = (v_source_id) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const v_stages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const v_stage = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const v_composition = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const _p$57 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$57, () => {
          const _p$58 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition"));
          return _p$58;
        }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")))) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false);
        }
        const _tmp$56 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
        const _p$58 = (v_item) => {
          const _p$59 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id"), v_source_id);
          return _p$59;
        };
        const v_source = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$56, "find", [_p$58]);
        const _p$59 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_source);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$59, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "composition")), () => {
          const _p$60 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_valid_preset.val, [v_source]));
          return _p$60;
        }))) {
          const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$60 = "Choose a saved single-stage specialist.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$57, [_p$60])));
        }
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_validate_book, [v_source]);
        v_stages.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition"), "stages");
        const _p$60 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stages.val, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "maxCompositionStages"), ">=");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$60)) {
          const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$61 = "Compose at most four stages.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$57, [_p$61])));
        }
        const _tmp$57 = v_stages.val;
        const _p$61 = (v_stage$2) => {
          const _p$62 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage$2, "source"), "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "id"));
          return _p$62;
        };
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$57, "some", [_p$61]))) {
          const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$62 = "This specialist is already a stage.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$58, [_p$62])));
        }
        const _p$62 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "id"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$62)) {
          const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$63 = "A specialist cannot contain itself.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$58, [_p$63])));
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stages.val, "length"), () => {
          const _p$63 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "sameCompositionBook"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "book")]));
          return _p$63;
        }))) {
          const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$63 = "All stages must use the same exact MoonBook and version. Your existing stages are unchanged.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$58, [_p$63])));
        }
        const _tmp$58 = { _0: "source", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [v_source]) };
        const _p$63 = "";
        v_stage.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$58, { _0: "handoff", _1: _p$63 }], 2));
        v_composition.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "compositionContract") }, { _0: "stages", _1: _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_stages.val]), _M0FP36vectie14moondesk_2dweb6bridge4list([v_stage.val])])) }], 2));
        const v_selections = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "compositionSelections"), [v_composition.val]);
        const _p$64 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selections, "knowledge_paths"), "length"), 20, ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$64, () => {
          const _p$65 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selections, "capabilities"), "length"), 16, ">");
          return _p$65;
        }))) {
          const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$65 = "Together these stages exceed 20 knowledge files or 16 capabilities. Revise the source specialists first.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$59, [_p$65])));
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageReplacement", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition", v_composition.val);
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "book")]));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), v_selections]);
        const _p$65 = "Added a saved revision snapshot. Enter its required output or handoff.";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$65);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$56 = { _0: "addStage", _1: _p$56 };
    const _p$57 = (v_index, v_source_id) => {
      const _p$58 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$58, () => {
        const _p$59 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"));
        return _p$59;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "loading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading")))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageReplacement", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const v_candidate = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_replacement_draft, [v_index, v_source_id]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageReplacement", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "index", _1: v_index }, { _0: "sourceId", _1: v_source_id }, { _0: "before", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft")]) }, { _0: "candidate", _1: v_candidate }], 4)));
        const _p$59 = "Compare the stage briefs and their selected references. Apply keeps this stage’s position and handoff; Create and Save remain separate.";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$59);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$57 = { _0: "previewStageReplacement", _1: _p$57 };
    const _p$58 = () => {
      const _p$59 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$59, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageReplacement", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      const _p$60 = "Replacement cancelled. Your composition is unchanged.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$60);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$58 = { _0: "cancelStageReplacement", _1: _p$58 };
    const _p$59 = () => {
      const v_pending = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "stageReplacement");
      const _p$60 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$60, () => {
        const _p$61 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"));
        return _p$61;
      }), () => {
        const _p$61 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_pending);
        return _p$61;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "loading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading")))) {
        return false;
      }
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const _p$61 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft")]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_pending, "before"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$61)) {
          const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$62 = "Your draft changed after the comparison. Review the replacement again; your edits are kept.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$59, [_p$62])));
        }
        const v_candidate = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_replacement_draft, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending, "index"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_pending, "sourceId")]);
        const _p$62 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_candidate]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending, "candidate")]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$62)) {
          const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$63 = "The saved source changed after the comparison. Review the replacement again.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$59, [_p$63])));
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "draft", v_candidate);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageReplacement", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        const _p$63 = "Stage replaced in this draft, with its handoff and position kept. Review the handoff for the new stage, then Create and Save the revised creator.";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$63);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageReplacement", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$59 = { _0: "applyStageReplacement", _1: _p$59 };
    const _p$60 = (v_index, v_value) => {
      const v_stage = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isInteger", [v_index]), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition"), "stages"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_stage, () => {
        const _p$61 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"));
        return _p$61;
      }))) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_stage, "handoff", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_text.val, [v_value]));
        const _p$61 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$61);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$60 = { _0: "editHandoff", _1: _p$60 };
    const _p$61 = (v_index, v_direction) => {
      const v_stages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_stages.val = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition"), "stages"));
      const _p$62 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_stages.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$62, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => {
        const _p$63 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isInteger", [v_index]));
        return _p$63;
      }), () => {
        const _p$63 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
        const _p$64 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$63, 1]), "includes", [v_direction]));
        return _p$64;
      }), () => {
        const _p$63 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)));
        return _p$63;
      }), () => {
        const _p$63 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, v_direction))));
        return _p$63;
      }))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageReplacement", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      const targets_36280 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, v_direction))), _M0FP36vectie14moondesk_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index))]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_stages.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index), _M0FP36vectie14moondesk_2dweb6bridge3get(targets_36280, "0"));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_stages.val, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, v_direction)), _M0FP36vectie14moondesk_2dweb6bridge3get(targets_36280, "1"));
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "compositionSelections"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition")])]);
      const _p$63 = "Stage order updated.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$63);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$61 = { _0: "moveStage", _1: _p$61 };
    const _p$62 = (v_index) => {
      const v_stages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_stages.val = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition"), "stages"));
      const _p$63 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_stages.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$63, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => {
        const _p$64 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isInteger", [v_index]));
        return _p$64;
      }), () => {
        const _p$64 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)));
        return _p$64;
      }))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "stageReplacement", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_stages.val, "splice", [v_index, 1]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "compositionSelections"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition")])]);
      const _p$64 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stages.val, "length"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$64)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      }
      const _p$65 = "Stage removed from this draft. Saved source specialists are unchanged.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$65);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$62 = { _0: "removeStage", _1: _p$62 };
    const _p$63 = (v_field, v_value) => {
      const _p$64 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$64, () => {
        const _p$65 = "name";
        const _p$66 = "purpose";
        const _p$67 = "example";
        const _p$68 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge4list([_p$65, _p$66, _p$67]), "includes", [v_field]));
        return _p$68;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_field), _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_text.val, [v_value]));
      const _p$65 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$65);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$63 = { _0: "edit", _1: _p$63 };
    const _p$64 = (v_value) => {
      const _p$65 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$65, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")))) {
        return false;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_text.val, [v_value]), "trim", []))) {
        const _tmp$64 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft");
        const _p$66 = "moondesk.specialist-task-form.v1";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$64, "task_form", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract", _1: _p$66 }, { _0: "template", _1: _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_text.val, [v_value]) }], 2)));
      } else {
        _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "task_form");
      }
      const _p$66 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$66);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$64 = { _0: "editTaskTemplate", _1: _p$64 };
    const _p$65 = (v_file) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _p$66 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$66, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing")), () => {
        const _p$67 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"));
        return _p$67;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
      }
      v_task_file_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_task_file_generation.val, 1);
      const v_current = v_task_file_generation.val;
      const v_creator = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created");
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "taskFileLoading", true);
      const _p$67 = "Reading task-only local text…";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$67);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _defer = () => {
        const _p$68 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_task_file_generation.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$68)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "taskFileLoading", false);
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "readTaskFile"), [v_file]);
          let _tmp$65;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$65 = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$65, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$7 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14748State__0(_cont_param, bindings, v_specialist_brief, v_state, v_task_file_generation, v_invalidate_file_previews, v_current, v_creator));
              let _bind$8;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _bind$8 = _ok._0;
              } else {
                const _err$3 = _bind$7;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$8 === undefined) {
                return;
              } else {
                const _Some = _bind$8;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err$2);
          }, _err_cont$2);
          let _tmp$66;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$66 = _ok._0;
          } else {
            return _bind$6;
          }
          const _tmp$67 = _tmp$66;
          if (_tmp$67.$tag === 1) {
            const _Some = _tmp$67;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14748State__0(_payload, bindings, v_specialist_brief, v_state, v_task_file_generation, v_invalidate_file_previews, v_current, v_creator));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14698State__2(_cont_param, v_state, v_task_file_generation, v_fail, v_current, _defer));
            let _tmp$65;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$65 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$66 = _tmp$65;
            if (_tmp$66.$tag === 1) {
              const _Some = _tmp$66;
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
            const _bind$5 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS146919_2adefer__try_2f901(_cont_param, _defer));
            let _tmp$65;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$65 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$66 = _tmp$65;
            if (_tmp$66.$tag === 1) {
              const _Some = _tmp$66;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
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
        if (_bind$5 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS14698State__2(_payload, v_state, v_task_file_generation, v_fail, v_current, _defer));
        }
      }
      return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS146919_2adefer__try_2f901(_err, _defer));
    });
    const _tmp$65 = { _0: "addTaskFile", _1: _p$65 };
    const _p$66 = (v_index) => {
      const _p$67 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$67, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => {
        const _p$68 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isInteger", [v_index]));
        return _p$68;
      }), () => {
        const _p$68 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFiles"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)));
        return _p$68;
      }))) {
        return false;
      }
      v_task_file_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_task_file_generation.val, 1);
      v_task_file_generation.val;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "taskFileLoading", false);
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFiles"), "splice", [v_index, 1]);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_invalidate_file_previews, []);
      const _p$68 = "Task file removed. Review the refreshed brief before preparing.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$68);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$66 = { _0: "removeTaskFile", _1: _p$66 };
    const _p$67 = () => {
      const _p$68 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$68, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reset_files, []);
      const _p$69 = "Task files cleared. The creator and Book are unchanged.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$69);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$67 = { _0: "clearTaskFiles", _1: _p$67 };
    const _p$68 = (v_key, v_value) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => {
        const _p$69 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "task_form"));
        return _p$69;
      }), () => {
        const _p$69 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskInputKeys"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "task_form"), "template")]), "includes", [v_key]));
        return _p$69;
      }))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskValues"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key), _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_text.val, [v_value]));
      const _p$69 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "taskPreview", _p$69);
      const _p$70 = "Inputs changed. Preview the filled task before preparing it.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$70);
      return true;
    };
    const _tmp$68 = { _0: "editTaskInput", _1: _p$68 };
    const _p$69 = () => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")), () => {
          const _p$70 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"));
          return _p$70;
        }))) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false);
        }
        const v_task = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fillTaskForm"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "task_form"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskValues")]);
        const v_brief = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_task_brief, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), v_task]);
        const _p$70 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_brief, "length"), 48000, ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$70)) {
          const _tmp$69 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$71 = "The filled brief exceeds the 48,000-character chat limit.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$69, [_p$71])));
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "taskPreview", v_brief);
        const _p$71 = "Review the exact filled brief below. Preparing it will not change the saved creator.";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$71);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        const _p$70 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "taskPreview", _p$70);
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$69 = { _0: "previewTask", _1: _p$69 };
    const _p$70 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_api.val, "tryExample", [true]);
    const _tmp$70 = { _0: "prepareTask", _1: _p$70 };
    const _p$71 = (v_file) => {
      const _tmp$71 = v_api.val;
      const _p$72 = "jsonl";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$71, "importTaskCsv", [v_file, _p$72]);
    };
    const _tmp$71 = { _0: "importTaskJsonl", _1: _p$71 };
    const _p$72 = (v_file, arg_1) => {
      const v_format = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
        const _p$73 = "csv";
        return _p$73;
      });
      return _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
        const _p$73 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$73, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")))) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
        }
        v_csv_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_csv_generation.val, 1);
        const v_current = v_csv_generation.val;
        const _defer = () => {
          const _p$74 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_csv_generation.val);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$74)) {
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "csvLoading", false);
            const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _ok._0;
            } else {
              return _bind$3;
            }
          }
          return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
        };
        let _err;
        _L: {
          const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
            const v_bytes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
            let v_label;
            const _p$74 = "jsonl";
            const _p$75 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_format, _p$74);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$75)) {
              const _p$76 = "JSONL";
              v_label = _p$76;
            } else {
              const _p$76 = "CSV";
              v_label = _p$76;
            }
            const v_creator = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created");
            const _p$76 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_creator, "task_form"));
            const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_p$76, () => {
              const _tmp$72 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
              const _p$77 = (v_record) => {
                const _p$78 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_record]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_creator]));
                return _p$78;
              };
              const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$72, "some", [_p$77]);
              let _tmp$73;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$73 = _ok._0;
              } else {
                return _bind$5;
              }
              const _p$78 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$73);
              return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$78);
            });
            let _tmp$72;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$72 = _ok._0;
            } else {
              return _bind$4;
            }
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$72)) {
              const _tmp$73 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
              const _p$77 = "Choose an unchanged saved creator with a task form, or save this revision first.";
              const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$73, [_p$77]);
              let _tmp$74;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$74 = _ok._0;
              } else {
                return _bind$5;
              }
              const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$74);
              let _tmp$75;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$75 = _ok._0;
              } else {
                return _bind$6;
              }
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$75));
            }
            const _p$77 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_file);
            const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$77, () => {
              const _p$78 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "arrayBuffer"));
              const _p$79 = "function";
              const _p$80 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$78, _p$79);
              return _p$80;
            }), () => {
              const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isFinite", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "size")]);
              let _tmp$73;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$73 = _ok._0;
              } else {
                return _bind$6;
              }
              const _p$78 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$73);
              return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$78);
            });
            let _tmp$73;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$73 = _ok._0;
            } else {
              return _bind$5;
            }
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_tmp$73, () => {
              const _p$78 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "size"), 0, "<");
              return _p$78;
            }), () => {
              const _p$78 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "size"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskCsvLimits"), "bytes"), ">");
              return _p$78;
            }))) {
              const _tmp$74 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
              const _p$78 = `Choose UTF-8 ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_label)} no larger than 512 KiB.`;
              const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$74, [_p$78]);
              let _tmp$75;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$75 = _ok._0;
              } else {
                return _bind$6;
              }
              const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$75);
              let _tmp$76;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$76 = _ok._0;
              } else {
                return _bind$7;
              }
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$76));
            }
            const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_clone.val, [v_creator]);
            let v_snapshot;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              v_snapshot = _ok._0;
            } else {
              return _bind$6;
            }
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "csvLoading", true);
            const _p$78 = `Reading local ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_label)}…`;
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$78);
            const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _ok._0;
            } else {
              return _bind$7;
            }
            const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_file, "arrayBuffer", []);
            let _tmp$74;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$74 = _ok._0;
            } else {
              return _bind$8;
            }
            const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$74, (_cont_param) => {
              let _err$2;
              _L$2: {
                const _bind$10 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15278State__0(_cont_param, bindings, v_text, v_state, v_csv_generation, v_file, v_format, v_current, v_bytes, v_label, v_snapshot));
                let _bind$11;
                if (_bind$10.$tag === 1) {
                  const _ok = _bind$10;
                  _bind$11 = _ok._0;
                } else {
                  const _err$3 = _bind$10;
                  _err$2 = _err$3._0;
                  break _L$2;
                }
                if (_bind$11 === undefined) {
                  return;
                } else {
                  const _Some = _bind$11;
                  const _payload = _Some;
                  _cont$2(_payload);
                  return;
                }
              }
              _err_cont$2(_err$2);
            }, _err_cont$2);
            let _tmp$75;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$75 = _ok._0;
            } else {
              return _bind$9;
            }
            const _tmp$76 = _tmp$75;
            if (_tmp$76.$tag === 1) {
              const _Some = _tmp$76;
              const _payload = _Some._0;
              return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS931(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15278State__0(_payload, bindings, v_text, v_state, v_csv_generation, v_file, v_format, v_current, v_bytes, v_label, v_snapshot));
            } else {
              return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
            }
          }, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$4 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15228State__2(_cont_param, v_state, v_csv_generation, v_fail, v_current, _defer));
              let _tmp$72;
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _tmp$72 = _ok._0;
              } else {
                const _err$3 = _bind$4;
                _err$2 = _err$3._0;
                break _L$2;
              }
              const _tmp$73 = _tmp$72;
              if (_tmp$73.$tag === 1) {
                const _Some = _tmp$73;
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
              const _bind$4 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS152219_2adefer__try_2f927(_cont_param, _defer));
              let _tmp$72;
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _tmp$72 = _ok._0;
              } else {
                const _err$3 = _bind$4;
                _err$2 = _err$3._0;
                break _L$2;
              }
              const _tmp$73 = _tmp$72;
              if (_tmp$73.$tag === 1) {
                const _Some = _tmp$73;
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
          if (_bind$4 === undefined) {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          } else {
            const _Some = _bind$4;
            const _payload = _Some;
            return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15228State__2(_payload, v_state, v_csv_generation, v_fail, v_current, _defer));
          }
        }
        return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS152219_2adefer__try_2f927(_err, _defer));
      });
    };
    const _tmp$72 = { _0: "importTaskCsv", _1: _p$72 };
    const _p$73 = (v_deliver) => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const _p$74 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$74, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing")), () => {
          const _p$75 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"));
          return _p$75;
        }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false);
        }
        const v_packet = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "exportTaskBatch"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), v_valid_preset.val]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_deliver)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_deliver, [v_packet]);
        }
        let _tmp$73;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_deliver)) {
          const _p$75 = "Local task checkpoint download requested. Check your browser downloads. It includes original CSV cells, mappings, applied corrections and the creator definition. Task-only files, unsaved row edits and run results are excluded.";
          _tmp$73 = _p$75;
        } else {
          const _p$75 = "Task checkpoint prepared. It contains task data; review private information before sharing it.";
          _tmp$73 = _p$75;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _tmp$73);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_packet);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$73 = { _0: "exportTaskCheckpoint", _1: _p$73 };
    const _p$74 = (v_file) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const _p$75 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$75, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "loading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
      }
      v_csv_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_csv_generation.val, 1);
      const v_current = v_csv_generation.val;
      const _defer = () => {
        const _p$76 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_csv_generation.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$76)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "csvLoading", false);
          const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$74 = v_clone.val;
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_saved_task_creator, []);
          let _tmp$75;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$75 = _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(_tmp$74, [_tmp$75]);
          let v_snapshot;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            v_snapshot = _ok._0;
          } else {
            return _bind$5;
          }
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFiles"), "length"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
            const _tmp$76 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$76 = "Clear task-only files before restoring a checkpoint, then add the files you intend to use again. Your current batch and files are kept.";
            const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$76, [_p$76]);
            let _tmp$77;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$77 = _ok._0;
            } else {
              return _bind$6;
            }
            const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$77);
            let _tmp$78;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$78 = _ok._0;
            } else {
              return _bind$7;
            }
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$78));
          }
          const _p$76 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_file);
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$76, () => {
            const _p$77 = _M0FP36vectie14moondesk_2dweb6bridge4kind(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "arrayBuffer"));
            const _p$78 = "function";
            const _p$79 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$77, _p$78);
            return _p$79;
          }), () => {
            const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isFinite", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "size")]);
            let _tmp$76;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$76 = _ok._0;
            } else {
              return _bind$7;
            }
            const _p$77 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$76);
            return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$77);
          });
          let _tmp$76;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$76 = _ok._0;
          } else {
            return _bind$6;
          }
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_tmp$76, () => {
            const _p$77 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "size"), 0, "<");
            return _p$77;
          }), () => {
            const _p$77 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "size"), _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskBatchByteLimit"), ">");
            return _p$77;
          }))) {
            const _tmp$77 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$77 = "Choose a UTF-8 task checkpoint no larger than 4 MiB.";
            const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$77, [_p$77]);
            let _tmp$78;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$78 = _ok._0;
            } else {
              return _bind$7;
            }
            const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge7invalid(_tmp$78);
            let _tmp$79;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$79 = _ok._0;
            } else {
              return _bind$8;
            }
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$79));
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "csvLoading", true);
          const _p$77 = "Reading local task checkpoint…";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$77);
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(v_file, "arrayBuffer", []);
          let _tmp$77;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$77 = _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$77, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$10 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15838State__0(_cont_param, bindings, v_valid_preset, v_state, v_csv_generation, v_inspect_csv_rows, v_saved_task_creator, v_current, v_snapshot));
              let _bind$11;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _bind$11 = _ok._0;
              } else {
                const _err$3 = _bind$10;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$11 === undefined) {
                return;
              } else {
                const _Some = _bind$11;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err$2);
          }, _err_cont$2);
          let _tmp$78;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$78 = _ok._0;
          } else {
            return _bind$9;
          }
          const _tmp$79 = _tmp$78;
          if (_tmp$79.$tag === 1) {
            const _Some = _tmp$79;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS933(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15838State__0(_payload, bindings, v_valid_preset, v_state, v_csv_generation, v_inspect_csv_rows, v_saved_task_creator, v_current, v_snapshot));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15788State__2(_cont_param, v_state, v_csv_generation, v_fail, v_current, _defer));
            let _tmp$74;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$74 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$75 = _tmp$74;
            if (_tmp$75.$tag === 1) {
              const _Some = _tmp$75;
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
            const _bind$4 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS157819_2adefer__try_2f962(_cont_param, _defer));
            let _tmp$74;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$74 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$75 = _tmp$74;
            if (_tmp$75.$tag === 1) {
              const _Some = _tmp$75;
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
        if (_bind$4 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS15788State__2(_payload, v_state, v_csv_generation, v_fail, v_current, _defer));
        }
      }
      return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS932(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS157819_2adefer__try_2f962(_err, _defer));
    });
    const _tmp$74 = { _0: "importTaskCheckpoint", _1: _p$74 };
    const _p$75 = (v_key, v_column) => {
      const v_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_csv.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv");
      const _p$76 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$76, () => {
        const _p$77 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_csv.val);
        return _p$77;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => {
        const _p$77 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskInputKeys"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "creator"), "task_form"), "template")]), "includes", [v_key]));
        return _p$77;
      }))) {
        return false;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "corrections")]), "length")))) {
        const _tmp$75 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$77 = "Cancel the row edit and reset row corrections before changing column mapping. Your corrections are kept.";
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$75, [_p$77])]);
      }
      const _p$77 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_column, _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$77)) {
        _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "mapping"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key));
      } else {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isInteger", [v_column]), () => {
          const _p$78 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_column, 0, ">=");
          return _p$78;
        }), () => {
          const _p$78 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_column, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "headers"), "length"), "<");
          return _p$78;
        }))) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "mapping"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key), v_column);
        } else {
          return false;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "inspected", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "selected", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      const _p$78 = "Mapping changed. Inspect rows again before selecting a task.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$78);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$75 = { _0: "mapTaskCsv", _1: _p$75 };
    const _p$76 = () => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const v_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        v_csv.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv");
        const _p$77 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$77, () => {
          const _p$78 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_csv.val);
          return _p$78;
        }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false);
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "selected", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "inspected", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "inspected", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect_csv_rows, [v_csv.val]));
        const _tmp$76 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "inspected");
        const _p$78 = (v_row) => {
          const _p$79 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors"), "length"));
          return _p$79;
        };
        const v_ready = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$76, "filter", [_p$78]), "length");
        const _p$79 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_ready)} of ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "rows"), "length"))} rows ready. Inspect a filled task and select one to review its exact brief.`;
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$79);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$76 = { _0: "inspectTaskCsv", _1: _p$76 };
    const _p$77 = (v_options) => {
      const v_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_csv.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv");
      const _p$78 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$78, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing")), () => {
        const _p$79 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_csv.val);
        return _p$79;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "resultEditor")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
        return false;
      }
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const v_checked = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "validateTaskExploration"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "creator"), "task_form"), v_options]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "exploration", v_checked);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "selected", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        const v_result = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "exploreTaskRows"), [v_csv.val]);
        let _tmp$77;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "inspected"))) {
          const _p$79 = `Showing ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "entries"), "length"))} of ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_result, "total"))} tasks. Source row numbers are unchanged. Select a visible row to review its exact brief.`;
          _tmp$77 = _p$79;
        } else {
          const _p$79 = "Task exploration set. Inspect CSV tasks to show current rows.";
          _tmp$77 = _p$79;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _tmp$77);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$77 = { _0: "exploreTaskCsv", _1: _p$77 };
    const _p$78 = (v_index) => {
      const v_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_csv.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv");
      const v_row = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index));
      const _p$79 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$79, () => {
        const _p$80 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isInteger", [v_index]));
        return _p$80;
      }), () => {
        const _p$80 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_row);
        return _p$80;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
        return false;
      }
      const _p$80 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "rows"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)), "cells"), "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "headers"), "length"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$80)) {
        const _tmp$78 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$81 = "This row has a different number of cells from the header. Correct the CSV structure and reimport it; no cells will be silently discarded.";
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$78, [_p$81])]);
      }
      const _tmp$78 = v_csv.val;
      const _tmp$79 = { _0: "index", _1: v_index };
      const _tmp$80 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
      const _tmp$81 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskInputKeys"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "creator"), "task_form"), "template")]);
      const _p$81 = (v_key) => _M0FP36vectie14moondesk_2dweb6bridge4list([v_key, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "values"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key))])]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$78, "editor", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$79, { _0: "values", _1: _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$80, "fromEntries", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$81, "map", [_p$81])]) }], 2)));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "selected", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      const _p$82 = `Edit task inputs for CSV row ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "number"))}. Apply validates a fresh brief; the imported file and saved creator stay unchanged.`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$82);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$78 = { _0: "beginTaskCsvRowEdit", _1: _p$78 };
    const _p$79 = (v_key, v_value) => {
      const v_editor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_editor.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), "editor");
      const _p$80 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$80, () => {
        const _p$81 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_editor.val);
        return _p$81;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => {
        const _p$81 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_value);
        const _p$82 = "string";
        const _p$83 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_p$81, _p$82);
        return _p$83;
      }), () => {
        const _p$81 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "length"), 4000, ">");
        return _p$81;
      }), () => {
        const _p$81 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "hasOwn", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "values"), v_key]));
        return _p$81;
      }))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "values"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key), v_value);
      const _p$81 = "Row edit is pending. Apply or cancel it before selecting a task.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$81);
      return true;
    };
    const _tmp$79 = { _0: "editTaskCsvRowInput", _1: _p$79 };
    const _p$80 = () => {
      const v_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_csv.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv");
      const _p$81 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$81, () => {
        const _p$82 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor"));
        return _p$82;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "editor", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "selected", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      const _p$82 = "Pending row edit cancelled. Previously applied corrections are kept. Select a row again to prepare it.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$82);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$80 = { _0: "cancelTaskCsvRowEdit", _1: _p$80 };
    const _p$81 = () => {
      const v_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const v_editor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_csv.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv");
      v_editor.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor");
      const _p$82 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$82, () => {
        const _p$83 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_editor.val);
        return _p$83;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
        return false;
      }
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const v_corrections = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const object_49514 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_49514, _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "corrections")]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_49514, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "index")), _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "values")]));
        v_corrections.val = object_49514;
        const v_rows = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_inspect_csv_rows, [v_csv.val, v_corrections.val]);
        const v_row = _M0FP36vectie14moondesk_2dweb6bridge3get(v_rows, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "index")));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors"), "length"))) {
          const _tmp$81 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _tmp$82 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors");
          const _p$83 = " ";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$81, [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$82, "join", [_p$83])])));
        }
        const _p$83 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "corrected"), "length"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$83)) {
          _M0FP36vectie14moondesk_2dweb6bridge6remove(v_corrections.val, _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "index")));
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "corrections", v_corrections.val);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "inspected", v_rows);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "editor", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "selected", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
        const _p$84 = `CSV row ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "number"))} validated with ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "corrected"), "length"))} corrected input(s). Select that row to review the refreshed exact brief before preparing.`;
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$84);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$81 = { _0: "applyTaskCsvRowEdit", _1: _p$81 };
    const _p$82 = (v_index) => {
      const v_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_csv.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv");
      const _p$83 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$83, () => {
        const _p$84 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_csv.val);
        return _p$84;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor")), () => {
        const _p$84 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isInteger", [v_index]));
        return _p$84;
      }), () => {
        const _p$84 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "hasOwn", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "corrections"), v_index]));
        return _p$84;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6remove(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "corrections"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "inspected", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "selected", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      const _p$84 = `CSV row ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "rows"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)), "number"))} restored to its imported inputs. Inspect rows again; the original errors may return.`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$84);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$82 = { _0: "resetTaskCsvRow", _1: _p$82 };
    const _p$83 = () => {
      const v_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_csv.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv");
      const _p$84 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$84, () => {
        const _p$85 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_csv.val);
        return _p$85;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "corrections", _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "inspected", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "selected", _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      const _p$85 = "All row corrections reset. Imported CSV data is unchanged. Inspect rows again or change the mapping.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$85);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$83 = { _0: "resetTaskCsvCorrections", _1: _p$83 };
    const _p$84 = (v_index) => {
      const v_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_csv.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv");
      const v_row = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index));
      const _p$85 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$85, () => {
        const _p$86 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), "isInteger", [v_index]));
        return _p$86;
      }), () => {
        const _p$86 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_row);
        return _p$86;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors"), "length")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")))) {
        return false;
      }
      const _tmp$84 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "exploreTaskRows"), [v_csv.val]), "entries");
      const _p$86 = (v_entry) => {
        const _p$87 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "index"), v_index);
        return _p$87;
      };
      const _p$87 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$84, "some", [_p$86]));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$87)) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv.val, "selected", v_index);
      const _p$88 = `CSV row ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "number"))} selected. Review its exact brief before preparing it in chat.`;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$88);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$84 = { _0: "selectTaskCsvRow", _1: _p$84 };
    const _p$85 = () => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const v_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        v_csv.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv");
        const v_row = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "selected")));
        const _p$86 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$86, () => {
          const _p$87 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_csv.val);
          return _p$87;
        }), () => {
          const _p$87 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_row);
          return _p$87;
        }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors"), "length")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")))) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false);
        }
        const _tmp$85 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "exploreTaskRows"), [v_csv.val]), "entries");
        const _p$87 = (v_entry) => {
          const _p$88 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_entry, "index"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "selected"));
          return _p$88;
        };
        const _p$88 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$85, "some", [_p$87]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$88)) {
          const _tmp$86 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$89 = "Select a visible task in the current exploration before preparing.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$86, [_p$89])));
        }
        const v_fresh = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "inspectTaskCsv"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "creator"), "task_form"), v_csv.val, _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "mapping"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "corrections")]), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "selected")));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_fresh, "errors"), "length"), () => {
          const _p$89 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_task_brief, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "creator"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_fresh, "task")]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "brief"));
          return _p$89;
        }), () => {
          const _p$89 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created")]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "creator")]));
          return _p$89;
        }))) {
          const _tmp$86 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$89 = "The selected CSV task changed. Inspect and select it again before preparing.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$86, [_p$89])));
        }
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_prepare_brief, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "creator"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "brief")]));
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$85 = { _0: "prepareTaskCsvRow", _1: _p$85 };
    const _p$86 = () => {
      const _p$87 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$87, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")))) {
        return false;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reset_csv, []);
      const _p$88 = "CSV tasks cleared from this page session. Saved creators are unchanged.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$88);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return true;
    };
    const _tmp$86 = { _0: "clearTaskCsv", _1: _p$86 };
    const _p$87 = (v_workspace_id) => {
      const _p$88 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$88, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition")))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$87 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "agents");
      const _p$89 = (v_item) => {
        const _p$90 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "workspace_id"), v_workspace_id);
        return _p$90;
      };
      const v_agent = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$87, "find", [_p$89]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book", _M0FP36vectie14moondesk_2dweb6bridge5truth(v_agent) ? _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workspace_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_agent, "workspace_id") }, { _0: "book_id", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_agent, "book_id") }, { _0: "name", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_agent, "name") }, { _0: "version", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_agent, "version") }], 4)) : _M0FP36vectie14moondesk_2dweb6bridge11null__value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "capabilities", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "knowledge_paths", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "hits", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      const _p$90 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$90);
      v_search_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_search_generation.val, 1);
      v_search_generation.val;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "searching", false);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$87 = { _0: "chooseBook", _1: _p$87 };
    const _p$88 = (v_value, v_selected) => {
      const _p$89 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$89, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition")), () => {
        const _p$90 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_selected_agent, []), "capabilities"), "includes", [v_value]));
        return _p$90;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$88 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft");
      let _tmp$89;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_selected)) {
        _tmp$89 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_unique.val, [_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "capabilities")]), _M0FP36vectie14moondesk_2dweb6bridge4list([v_value])]))]);
      } else {
        const _tmp$90 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "capabilities");
        const _p$90 = (v_item) => {
          const _p$91 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_item, v_value);
          return _p$91;
        };
        _tmp$89 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$90, "filter", [_p$90]);
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$88, "capabilities", _tmp$89);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$88 = { _0: "toggleCapability", _1: _p$88 };
    const _p$89 = (v_path, v_selected) => {
      const _p$90 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$90, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition")), () => {
        const _p$91 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_path.val, [v_path]));
        return _p$91;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_selected, () => {
        const _tmp$89 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "hits");
        const _p$91 = (v_hit) => {
          const _p$92 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_hit, "path"), v_path);
          return _p$92;
        };
        const _p$92 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$89, "some", [_p$91]));
        return _p$92;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_selected, () => {
        const _p$91 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "knowledge_paths"), "includes", [v_path]));
        return _p$91;
      }), () => {
        const _p$91 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "knowledge_paths"), "length"), 20, ">=");
        return _p$91;
      }))) {
        const _tmp$89 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$91 = "Select at most 20 knowledge files.";
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$89, [_p$91])]);
      }
      const _tmp$89 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft");
      let _tmp$90;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_selected)) {
        _tmp$90 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_unique.val, [_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "knowledge_paths")]), _M0FP36vectie14moondesk_2dweb6bridge4list([v_path])]))]);
      } else {
        const _tmp$91 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "knowledge_paths");
        const _p$91 = (v_item) => {
          const _p$92 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_item, v_path);
          return _p$92;
        };
        _tmp$90 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$91, "filter", [_p$91]);
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$89, "knowledge_paths", _tmp$90);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$89 = { _0: "toggleKnowledge", _1: _p$89 };
    const _p$90 = (v_query) => _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
      const v_book = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_book.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition"))) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
      }
      const _p$91 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"));
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge11alternativeHRPC15error5Error(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$91, () => {
        const _p$92 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_book.val);
        return _p$92;
      }), () => {
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_text.val, [v_query]);
        let _tmp$90;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$90 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$90, "trim", []);
        let _tmp$91;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$91 = _ok._0;
        } else {
          return _bind$5;
        }
        const _p$92 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$91);
        return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_p$92);
      });
      let _tmp$90;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$90 = _ok._0;
      } else {
        return _bind$3;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_tmp$90)) {
        const _tmp$91 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
        const _p$92 = "Choose a Book and enter a knowledge search.";
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$91, [_p$92]);
        let _tmp$92;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$92 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_fail, [_tmp$92]);
        let _tmp$93;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$93 = _ok._0;
        } else {
          return _bind$5;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$93));
      }
      v_search_generation.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_search_generation.val, 1);
      const v_current = v_search_generation.val;
      const v_workspace_id = _M0FP36vectie14moondesk_2dweb6bridge3get(v_book.val, "workspace_id");
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "searching", true);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "hits", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _defer = () => {
        const _p$92 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_current, v_search_generation.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$92)) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "searching", false);
          const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_notify, []);
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
        }
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      };
      let _err;
      _L: {
        const _bind$5 = _M0FP36vectie14moondesk_2dweb6bridge14attempt__async((_cont$2, _err_cont$2) => {
          const _tmp$91 = _M0FP36vectie14moondesk_2dweb6bridge6global("URLSearchParams");
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_text.val, [v_query]);
          let _tmp$92;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$92 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moondesk_2dweb6bridge13checked__call(_tmp$92, "trim", []);
          let _tmp$93;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$93 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$94 = { _0: "query", _1: _tmp$93 };
          const _p$92 = "pages-search.v1";
          const _tmp$95 = { _0: "contract", _1: _p$92 };
          const _tmp$96 = { _0: "workspace", _1: v_workspace_id };
          const _p$93 = "files";
          const _bind$8 = _M0FP36vectie14moondesk_2dweb6bridge18checked__construct(_tmp$91, [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$94, _tmp$95, _tmp$96, { _0: "mode", _1: _p$93 }], 4))]);
          let v_params;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            v_params = _ok._0;
          } else {
            return _bind$8;
          }
          const _p$94 = "/api/search?";
          const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_request, [_M0FP36vectie14moondesk_2dweb6bridge3add(_p$94, v_params)]);
          let _tmp$97;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$97 = _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP36vectie14moondesk_2dweb6bridge7resolve(_tmp$97, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$11 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS935(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16378State__1(_cont_param, v_safe_path, v_state, v_search_generation, v_current, v_workspace_id, _cont$2, _err_cont$2));
              let _bind$12;
              if (_bind$11.$tag === 1) {
                const _ok = _bind$11;
                _bind$12 = _ok._0;
              } else {
                const _err$3 = _bind$11;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$12 === undefined) {
                return;
              } else {
                const _Some = _bind$12;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err$2);
          }, _err_cont$2);
          let _tmp$98;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$98 = _ok._0;
          } else {
            return _bind$10;
          }
          const _tmp$99 = _tmp$98;
          if (_tmp$99.$tag === 1) {
            const _Some = _tmp$99;
            const _payload = _Some._0;
            return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS935(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16378State__1(_payload, v_safe_path, v_state, v_search_generation, v_current, v_workspace_id, _cont$2, _err_cont$2));
          } else {
            return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
          }
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$6 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS934(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16328State__2(_cont_param, v_state, v_search_generation, v_fail, v_current, _defer));
            let _tmp$91;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$91 = _ok._0;
            } else {
              const _err$3 = _bind$6;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$92 = _tmp$91;
            if (_tmp$92.$tag === 1) {
              const _Some = _tmp$92;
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
            const _bind$6 = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS934(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS163220_2adefer__try_2f1033(_cont_param, _defer));
            let _tmp$91;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$91 = _ok._0;
            } else {
              const _err$3 = _bind$6;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$92 = _tmp$91;
            if (_tmp$92.$tag === 1) {
              const _Some = _tmp$92;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _bind$6 = _ok._0;
        } else {
          const _err$2 = _bind$5;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$6 === undefined) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$6;
          const _payload = _Some;
          return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS934(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS16328State__2(_payload, v_state, v_search_generation, v_fail, v_current, _defer));
        }
      }
      return _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initializeN16_2aasync__driverS934(new _M0DTP36vectie14moondesk_2dweb23specialist__builder__js65_24vectie_2fmoondesk_2dweb_2fspecialist__builder__js_2einitializeL5StateS163220_2adefer__try_2f1033(_err, _defer));
    });
    const _tmp$90 = { _0: "search", _1: _p$90 };
    const _p$91 = () => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading")), () => {
          const _p$92 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"));
          return _p$92;
        }))) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false);
        }
        const v_previous = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created");
        const object_55901 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_55901, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft")])]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_55901, "contract", v_contract.val);
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_55901, "id", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "id"), () => _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_id, [])));
        _M0FP36vectie14moondesk_2dweb6bridge3put(object_55901, "revision", _M0FP36vectie14moondesk_2dweb6bridge5truth(v_previous) ? _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_previous, "revision"), 1) : 1);
        const _p$92 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_previous);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$92, () => {
          const _tmp$91 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
          const _p$93 = (v_item) => {
            const _p$94 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(object_55901, "id"));
            return _p$94;
          };
          return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$91, "some", [_p$93]), () => {
            const _p$94 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(object_55901, "imported_from"), "source_id"), _M0FP36vectie14moondesk_2dweb6bridge3get(object_55901, "id"));
            return _p$94;
          });
        }))) {
          const _tmp$91 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$93 = "A new specialist needs a distinct identity. Create it again to request a new ID.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$91, [_p$93])));
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(object_55901, "variant"), () => {
          const _p$93 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(object_55901, "name"), "trim", []), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(object_55901, "variant"), "source_name"), "trim", []));
          return _p$93;
        }))) {
          const _tmp$91 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$93 = "Give the variant a different name from its saved source.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$91, [_p$93])));
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(object_55901, "task_form"))) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskInputKeys"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(object_55901, "task_form"), "template")]);
        }
        const _p$93 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_valid_preset.val, [object_55901]));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$93)) {
          const _tmp$91 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          let _tmp$92;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(object_55901, "composition"))) {
            const _p$94 = "Enter a name, purpose and example; choose 2–4 compatible stages and give every stage an output or handoff (at most 2,000 characters). Purpose and example must each be under 8,000 characters.";
            _tmp$92 = _p$94;
          } else {
            const _p$94 = "Enter a name, purpose, example, and select a MoonBook. Keep purpose and example under 8,000 characters each.";
            _tmp$92 = _p$94;
          }
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$91, [_tmp$92])));
        }
        const _p$94 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_specialist_brief.val, [object_55901]), "length"), 48000, ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$94)) {
          const _tmp$91 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$95 = "The specialist brief exceeds the 48,000-character chat limit. Shorten the overall task or use shorter source specialists.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$91, [_p$95])));
        }
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_validate_book, [object_55901]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"))) {
          _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"), "preview", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "refinedTaskBrief"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"), object_55901, v_specialist_brief.val]));
        } else {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reset_task, []);
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "created", object_55901);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "editing", false);
        const _p$95 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "prepared", _p$95);
        let _tmp$91;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"))) {
          const _p$96 = "Corrected variant created locally. Review the same captured task below, prepare it in chat, and use ordinary Send. Save specialist keeps the correction for future work; no improvement has been verified.";
          _tmp$91 = _p$96;
        } else {
          const _p$96 = "Specialist created locally. Review the exact brief, try it in chat, or save it.";
          _tmp$91 = _p$96;
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _tmp$91);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$91 = { _0: "create", _1: _p$91 };
    const _p$92 = () => {
      const _p$93 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$93, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"))) {
        const _tmp$92 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement");
        const _p$94 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$92, "preview", _p$94);
      } else {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reset_task, []);
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "draft", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created")]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "editing", true);
      const _p$94 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "prepared", _p$94);
      const _p$95 = "Revise the fields, then create the next revision.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$95);
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$92 = { _0: "revise", _1: _p$92 };
    const _p$93 = () => {
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        const v_records = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const _p$94 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$94, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading")))) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false);
        }
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "storage_error"), () => {
          const _p$95 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_storage);
          return _p$95;
        }))) {
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Error"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "storage_error"), () => {
            const _p$95 = "Browser storage is unavailable.";
            return _p$95;
          })])));
        }
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_validate_book, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created")]);
        const _p$95 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(v_storage, "getItem", [v_storage_key]), v_store_snapshot.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$95)) {
          const _tmp$93 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$96 = "Saved specialists changed in another window. Close and reopen the builder before saving; your current draft is kept.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$93, [_p$96])));
        }
        const _tmp$93 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
        const _p$96 = (v_item) => {
          const _p$97 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "id"));
          return _p$97;
        };
        const v_existing = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$93, "find", [_p$96]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_existing, () => {
          const _p$97 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_existing]), v_base_record.val);
          return _p$97;
        }), () => {
          const _p$97 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_existing]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created")]));
          return _p$97;
        }))) {
          const _tmp$94 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$97 = "A newer revision of this specialist was saved elsewhere. Reopen that saved revision before editing it.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$94, [_p$97])));
        }
        const _tmp$94 = _M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created")])]);
        const _tmp$95 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
        const _tmp$96 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
        const _p$97 = (v_item) => {
          const _p$98 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "id"));
          return _p$98;
        };
        v_records.val = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$94, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$95, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$96, "filter", [_p$97])])]));
        const _p$98 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_records.val, "length"), v_max_records.val, ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$98)) {
          const _tmp$97 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$99 = "This browser already has 64 specialists.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$97, [_p$99])));
        }
        const _tmp$97 = _M0FP36vectie14moondesk_2dweb6bridge6global("JSON");
        const _p$99 = "moondesk.specialist-library.v1";
        const v_raw = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$97, "stringify", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract", _1: _p$99 }, { _0: "records", _1: v_records.val }], 2))]);
        const _p$100 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_raw, "length"), 2000000, ">");
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$100)) {
          const _tmp$98 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$101 = "Saved specialists exceed the local size limit.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$98, [_p$101])));
        }
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_storage, "setItem", [v_storage_key, v_raw]);
        const _p$101 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(v_storage, "getItem", [v_storage_key]), v_raw);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$101)) {
          const _tmp$98 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
          const _p$102 = "The local save could not be verified.";
          return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$98, [_p$102])));
        }
        v_store_snapshot.val = v_raw;
        v_store_snapshot.val;
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "records", v_records.val);
        v_base_record.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created")]);
        v_base_record.val;
        const _p$102 = "Saved in this browser. Reopen it from Saved specialists on this Desk origin.";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _p$102);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(true);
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
        return _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_failure]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$93 = { _0: "save", _1: _p$93 };
    const _p$94 = (v_id$2) => {
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _tmp$94 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
      const _p$95 = (v_item) => {
        const _p$96 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "id"), v_id$2);
        return _p$96;
      };
      const v_record = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$94, "find", [_p$95]);
      const _p$96 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_record);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$96)) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reset_task, []);
      v_base_record.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_record]);
      v_base_record.val;
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "created", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [v_record]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "draft", _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_clone.val, [v_record]));
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "editing", false);
      const _p$97 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "prepared", _p$97);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "hits", _M0FP36vectie14moondesk_2dweb6bridge4list([]));
      const _p$98 = "Reopened saved revision ";
      const _tmp$95 = _M0FP36vectie14moondesk_2dweb6bridge3add(_p$98, _M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "revision"));
      const _p$99 = ". Knowledge references are resolved when the chat runs.";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _M0FP36vectie14moondesk_2dweb6bridge3add(_tmp$95, _p$99));
      _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    const _tmp$94 = { _0: "reopen", _1: _p$94 };
    const _p$95 = (arg_0$2) => {
      const v_use_task = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0$2, () => false);
      return _M0FP36vectie14moondesk_2dweb6bridge7promise((_cont, _err_cont) => {
        const _p$96 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$96, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")))) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(false));
        }
        const v_prepared_prompt = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
        const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
          v_prepared_prompt.val = _M0FP36vectie14moondesk_2dweb6bridge5truth(v_use_task) ? _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_task_brief, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "fillTaskForm"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "task_form"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskValues")])]) : _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_task_brief, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created")]);
          v_prepared_prompt.val;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_use_task, () => {
            const _p$97 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskPreview"));
            return _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$97, () => {
              const _p$98 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskPreview"), v_prepared_prompt.val);
              return _p$98;
            });
          }))) {
            const _tmp$95 = _M0FP36vectie14moondesk_2dweb6bridge6global("Error");
            const _p$97 = "Preview the current filled task before preparing it.";
            return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge12throw__error(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$95, [_p$97])));
          }
          return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
        });
        if (_bind$3.$tag === 1) {
          const _Ok = _bind$3;
          const _x = _Ok._0;
          if (_x.$tag === 1) {
            const _Some = _x;
            const _result = _Some._0;
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_result));
          }
        } else {
          const _Err = _bind$3;
          const _failure = _Err._0;
          const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_fail, [_failure]);
          let _tmp$95;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$95 = _ok._0;
          } else {
            return _bind$4;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$95));
        }
        const _bind$4 = _M0FP36vectie14moondesk_2dweb6bridge15checked__invoke(v_prepare_brief, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), v_prepared_prompt.val]);
        let _tmp$95;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$95 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$95));
      });
    };
    const _tmp$95 = { _0: "tryExample", _1: _p$95 };
    const _p$96 = (v_action, v_payload) => {
      const v_reply = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => {
        v_reply.val = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [v_payload]);
        v_reply.val;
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
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$97 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "pending"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$97, () => {
        const _p$98 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_reply.val, "request_id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "pending"));
        return _p$98;
      }))) {
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "preparing", false);
      const _p$98 = "";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "pending", _p$98);
      const _p$99 = "specialist-prepared";
      const _p$100 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_action, _p$99);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$100)) {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFiles"), "length"))) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_reset_files, []);
        }
        const _p$101 = "Example prepared in chat. Click Send there to run it. No trial result has been recorded.";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "prepared", _p$101);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "status", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "prepared"));
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_state, "open", false);
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_notify, []);
      } else {
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_fail, [_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Error"), [_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_reply.val, "message"), () => {
          const _p$101 = "The example could not be prepared.";
          return _p$101;
        })])]);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_api.val = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$27, _tmp$28, _tmp$29, _tmp$30, _tmp$31, _tmp$32, _tmp$33, _tmp$34, _tmp$35, _tmp$36, _tmp$37, _tmp$38, _tmp$39, _tmp$40, _tmp$41, _tmp$42, _tmp$43, _tmp$44, _tmp$45, _tmp$46, _tmp$47, _tmp$48, _tmp$49, _tmp$50, _tmp$51, _tmp$52, _tmp$53, _tmp$54, _tmp$55, _tmp$56, _tmp$57, _tmp$58, _tmp$59, _tmp$60, _tmp$61, _tmp$62, _tmp$63, _tmp$64, _tmp$65, _tmp$66, _tmp$67, _tmp$68, _tmp$69, _tmp$70, _tmp$71, _tmp$72, _tmp$73, _tmp$74, _tmp$75, _tmp$76, _tmp$77, _tmp$78, _tmp$79, _tmp$80, _tmp$81, _tmp$82, _tmp$83, _tmp$84, _tmp$85, _tmp$86, _tmp$87, _tmp$88, _tmp$89, _tmp$90, _tmp$91, _tmp$92, _tmp$93, _tmp$94, _tmp$95, { _0: "receive", _1: _p$96 }], 70));
    return v_api.val;
  };
  v_create_specialist_controller.val = _p$7;
  const _p$8 = (arg_0) => {
    const v_options = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_mounted.val, () => {
      const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mounted.val, "scope"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "scope"));
      return _p$9;
    }))) {
      _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mounted.val, "controller"), "close", []);
      v_mounted.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_mounted.val;
    }
    const _p$9 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_mounted.val);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$9)) {
      v_mounted.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_mount_specialist_builder.val, [v_options]);
      v_mounted.val;
    }
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mounted.val, "controller"), "open", []);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_open_specialist_builder.val = _p$8;
  const _p$9 = (v_action, v_value) => {
    _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge3get(v_mounted.val, "controller"), "receive", [v_action, v_value]);
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_receive_specialist_signal.val = _p$9;
  const _p$10 = (arg_0) => {
    const group_61737 = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_doc = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(group_61737, "document"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "document"));
    const v_download = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(_M0FP36vectie14moondesk_2dweb6bridge3get(group_61737, "download"), () => {
      const _p$11 = (v_packet) => _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "downloadCreator"), [v_packet, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "document", _1: v_doc }], 1))]);
      return _p$11;
    });
    const v_options = _M0FP36vectie14moondesk_2dweb6bridge4omit(group_61737, new _M0TPB5ArrayGsE(["document", "download"], 2));
    const v_panel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_overlay = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_return_focus = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_app = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_was_inert = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_task_preview_node = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_render_epoch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_el = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_status = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_controller = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_create_control = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_sync_creation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_field = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_checkbox = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const v_render = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
    const _p$11 = (v_state) => {
      const v_close = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_create_control.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
      v_create_control.val;
      v_render_epoch.val = _M0FP36vectie14moondesk_2dweb6bridge3add(v_render_epoch.val, 1);
      v_render_epoch.val;
      const v_epoch = v_render_epoch.val;
      const _p$12 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "open"));
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$12)) {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_panel.val)) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_overlay.val, "remove", []);
          v_panel.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
          v_panel.val;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_app.val)) {
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_app.val, "inert", v_was_inert.val);
          }
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_return_focus.val, "isConnected"))) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_return_focus.val, "focus", []);
          }
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      }
      const _p$13 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_panel.val);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$13)) {
        v_return_focus.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "activeElement");
        v_return_focus.val;
        const _tmp$2 = v_el.val;
        const _p$14 = "section";
        const _p$15 = "";
        const _p$16 = "specialist-builder";
        v_panel.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$14, _p$15, _p$16]);
        v_panel.val;
        const _tmp$3 = v_panel.val;
        const _p$17 = "role";
        const _p$18 = "dialog";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "setAttribute", [_p$17, _p$18]);
        const _tmp$4 = v_panel.val;
        const _p$19 = "aria-modal";
        const _p$20 = "true";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "setAttribute", [_p$19, _p$20]);
        const _tmp$5 = v_panel.val;
        const _p$21 = "aria-label";
        const _p$22 = "Build your specialist";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$5, "setAttribute", [_p$21, _p$22]);
        const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_panel.val, "dataset");
        const _p$23 = "specialist-builder";
        _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "testid", _p$23);
        const _tmp$7 = v_panel.val;
        const _p$24 = "keydown";
        const _p$25 = (v_event) => {
          const _tmp$8 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
          const _p$26 = "Escape";
          const _p$27 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$8, _p$26);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$27)) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "close", []);
          }
          const _tmp$9 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
          const _p$28 = "Tab";
          const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$9, _p$28);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$29)) {
            const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
            const _tmp$11 = v_panel.val;
            const _p$30 = "button, input, textarea, select, summary";
            const _tmp$12 = _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$10, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$11, "querySelectorAll", [_p$30])])]));
            const _p$31 = (v_item) => {
              const _p$32 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "disabled"));
              return _p$32;
            };
            const v_focusable = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "filter", [_p$31]);
            const v_first = _M0FP36vectie14moondesk_2dweb6bridge3get(v_focusable, _M0FP36vectie14moondesk_2dweb6bridge4text(0));
            const _p$32 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
            const v_last = _M0FP36vectie14moondesk_2dweb6bridge4call(v_focusable, "at", [_p$32]);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "shiftKey"), () => {
              const _p$33 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "activeElement"), v_first);
              return _p$33;
            }))) {
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
              _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_last, "focus", []);
            } else {
              const _p$33 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "shiftKey"));
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$33, () => {
                const _p$34 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "activeElement"), v_last);
                return _p$34;
              }))) {
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
                _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_first, "focus", []);
              }
            }
          }
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "addEventListener", [_p$24, _p$25]);
        const _tmp$8 = v_el.val;
        const _p$26 = "div";
        const _p$27 = "";
        const _p$28 = "specialist-overlay";
        v_overlay.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$26, _p$27, _p$28]);
        v_overlay.val;
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_overlay.val, "append", [v_panel.val]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "body"), "append", [v_overlay.val]);
        const _p$29 = "app";
        v_app.val = _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_doc, "getElementById", [_p$29]);
        v_app.val;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_app.val)) {
          v_was_inert.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_app.val, "inert");
          v_was_inert.val;
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_app.val, "inert", true);
        }
      }
      let v_focused_name;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "contains", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "activeElement")]))) {
        v_focused_name = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_doc, "activeElement"), "name");
      } else {
        const _p$14 = "";
        v_focused_name = _p$14;
      }
      const _tmp$2 = v_panel.val;
      const _p$14 = ".specialist-portable";
      const v_portable_open = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "querySelector", [_p$14]), "open"), () => {
        const _p$15 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "portableImport"));
        const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$15);
        return _p$16;
      }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading"));
      const _tmp$3 = v_panel.val;
      const _p$15 = ".specialist-task-form";
      const v_task_form_open = _M0FP36vectie14moondesk_2dweb6bridge8or__else(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "querySelector", [_p$15]), "open"), () => {
        const _p$16 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "task_form"), "template"));
        const _p$17 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$16);
        return _p$17;
      });
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "replaceChildren", []);
      const _tmp$4 = v_el.val;
      const _p$16 = "header";
      const _p$17 = "";
      const _p$18 = "specialist-header";
      const v_head = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$4, [_p$16, _p$17, _p$18]);
      const _tmp$5 = v_button.val;
      const _p$19 = "";
      const _p$20 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "close", []);
      v_close.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [_p$19, _p$20]);
      const _tmp$6 = v_close.val;
      const _p$21 = "moon-icon-button";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$6, "className", _p$21);
      const _tmp$7 = v_close.val;
      const _p$22 = "aria-label";
      const _p$23 = "Close";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$7, "setAttribute", [_p$22, _p$23]);
      const _tmp$8 = v_close.val;
      const _p$24 = "Close";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$8, "title", _p$24);
      const _tmp$9 = v_el.val;
      const _p$25 = "span";
      const _p$26 = "";
      const _p$27 = "moon-icon";
      const v_close_icon = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$9, [_p$25, _p$26, _p$27]);
      const _tmp$10 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_close_icon, "dataset");
      const _p$28 = "close";
      _M0FP36vectie14moondesk_2dweb6bridge3put(_tmp$10, "icon", _p$28);
      const _p$29 = "aria-hidden";
      const _p$30 = "true";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_close_icon, "setAttribute", [_p$29, _p$30]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_close.val, "append", [v_close_icon]);
      const _tmp$11 = v_el.val;
      const _p$31 = "h2";
      const _p$32 = "Build your specialist";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_head, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$11, [_p$31, _p$32]), v_close.val]);
      const _tmp$12 = v_panel.val;
      const _tmp$13 = v_el.val;
      const _p$33 = "p";
      const _p$34 = "Create a reusable specialist with a MoonBook. Saved in this browser.";
      _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$12, "append", [v_head, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$13, [_p$33, _p$34])]);
      const _tmp$14 = v_el.val;
      const _p$35 = "section";
      const v_saved = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$14, [_p$35]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records"), "length"))) {
        const _tmp$15 = v_el.val;
        const _p$36 = "h3";
        const _p$37 = "Saved specialists";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_saved, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$36, _p$37])]);
      }
      const _tmp$15 = v_button.val;
      const _p$36 = "New specialist";
      const _p$37 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "newDraft", []);
      const _tmp$16 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$15, [_p$36, _p$37, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => {
        const _p$38 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"));
        const _p$39 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$38);
        return _p$39;
      })]);
      const _tmp$17 = v_button.val;
      const _p$38 = "Compose specialists";
      const _p$39 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "newComposition", []);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_saved, "append", [_tmp$16, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$17, [_p$38, _p$39, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => {
        const _p$40 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"));
        const _p$41 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$40);
        return _p$41;
      })])]);
      const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records"));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$18 = 0;
      while (true) {
        const _ = _tmp$18;
        if (_ < _bind$4) {
          const item_66381 = _bind$5[_];
          const _tmp$19 = v_el.val;
          const _p$40 = "div";
          const _p$41 = "";
          const _p$42 = "specialist-actions";
          const v_row = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$40, _p$41, _p$42]);
          const _tmp$20 = v_button.val;
          const _p$43 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_66381, "name"))} · revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_66381, "revision"))}`;
          const _p$44 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "reopen", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_66381, "id")]);
          const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [_p$43, _p$44, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => {
            const _p$45 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"));
            const _p$46 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$45);
            return _p$46;
          })]);
          const _tmp$22 = v_button.val;
          const _p$45 = `Create variant of ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_66381, "name"))}`;
          const _p$46 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "forkSaved", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_66381, "id")]);
          const _tmp$23 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [_p$45, _p$46, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => {
            const _p$47 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"));
            const _p$48 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$47);
            return _p$48;
          })]);
          const _tmp$24 = v_button.val;
          const _p$47 = `Export ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_66381, "name"))}`;
          const _p$48 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "exportSaved", [_M0FP36vectie14moondesk_2dweb6bridge3get(item_66381, "id"), v_download]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_row, "append", [_tmp$21, _tmp$23, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$24, [_p$47, _p$48, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")])]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_saved, "append", [v_row]);
          _tmp$18 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_saved]);
      const _tmp$19 = v_el.val;
      const _p$40 = "details";
      const _p$41 = "";
      const _p$42 = "specialist-portable";
      const v_portable_area = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$19, [_p$40, _p$41, _p$42]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_portable_area, "open", v_portable_open);
      const _tmp$20 = v_el.val;
      const _p$43 = "summary";
      const _p$44 = "Import or move a specialist";
      const _tmp$21 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$20, [_p$43, _p$44]);
      const _tmp$22 = v_el.val;
      const _p$45 = "p";
      const _p$46 = "Export one saved definition as local JSON, then explicitly import that file here or in another Desk library. Includes brief, task template and composition snapshots; excludes knowledge file bytes, task inputs, credential fields and permissions. Authored text may contain private information; review before sharing. No automatic sync or origin storage transfer. Review file text before trying it.";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_portable_area, "append", [_tmp$21, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$22, [_p$45, _p$46])]);
      const _tmp$23 = v_el.val;
      const _p$47 = "label";
      let _tmp$24;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading"))) {
        const _p$48 = "Checking creator file…";
        _tmp$24 = _p$48;
      } else {
        const _p$48 = "Import local creator JSON";
        _tmp$24 = _p$48;
      }
      const _tmp$25 = _tmp$24;
      const _p$48 = "specialist-field";
      const v_import_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$23, [_p$47, _tmp$25, _p$48]);
      const _tmp$26 = v_el.val;
      const _p$49 = "input";
      const v_import_file = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$26, [_p$49]);
      const _p$50 = "file";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_import_file, "type", _p$50);
      const _p$51 = "creator-import-file";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_import_file, "name", _p$51);
      const _p$52 = ".json,application/json";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_import_file, "accept", _p$52);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_import_file, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "loading"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => {
        const _p$53 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"));
        const _p$54 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$53);
        return _p$54;
      }));
      const _p$53 = "change";
      const _p$54 = () => {
        const _p$55 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_epoch, v_render_epoch.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$55, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_import_file, "files"), _M0FP36vectie14moondesk_2dweb6bridge4text(0))))) {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "importCreatorFile", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_import_file, "files"), _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_import_file, "addEventListener", [_p$53, _p$54]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_import_label, "append", [v_import_file]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_portable_area, "append", [v_import_label]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "portableImport"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading")))) {
        const _tmp$27 = v_button.val;
        const _p$55 = "Cancel creator import";
        const _p$56 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "cancelCreatorImport", []);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_portable_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [_p$55, _p$56, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")])]);
      }
      const v_pending_import = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "portableImport");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_pending_import)) {
        const v_imported = _M0FP36vectie14moondesk_2dweb6bridge3get(v_pending_import, "creator");
        const _tmp$27 = v_el.val;
        const _p$55 = "p";
        const _p$56 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending_import, "name"), () => {
          const _p$57 = "Creator file";
          return _p$57;
        }))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_imported, "name"))} · source revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_imported, "revision"))}. Source IDs and names are unverified file metadata. Import creates a fresh local identity at revision 1.`;
        const _tmp$28 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [_p$55, _p$56]);
        const _tmp$29 = v_el.val;
        const _p$57 = "p";
        const _p$58 = `Required Book: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_imported, "book"), "book_id"))} · version ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_imported, "book"), "version"))}. The original workspace is not adopted.`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_portable_area, "append", [_tmp$28, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$29, [_p$57, _p$58])]);
        const _tmp$30 = v_el.val;
        const _p$59 = "details";
        const v_review = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$59]);
        const _tmp$31 = v_el.val;
        const _p$60 = "summary";
        const _p$61 = "Review imported definition";
        const _tmp$32 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$31, [_p$60, _p$61]);
        const _tmp$33 = v_el.val;
        const _p$62 = "pre";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_review, "append", [_tmp$32, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$33, [_p$62, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_imported, _M0FP36vectie14moondesk_2dweb6bridge11null__value, 2])])]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_portable_area, "append", [v_review]);
        const _tmp$34 = v_el.val;
        const _p$63 = "label";
        const _p$64 = "Bind to installed MoonBook";
        const _p$65 = "specialist-field";
        const v_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$34, [_p$63, _p$64, _p$65]);
        const _tmp$35 = v_el.val;
        const _p$66 = "select";
        const v_select = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$35, [_p$66]);
        const _p$67 = "creator-import-book";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "name", _p$67);
        const _tmp$36 = v_el.val;
        const _p$68 = "option";
        const _p$69 = "Choose exact installed Book and version";
        const v_empty = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$36, [_p$68, _p$69]);
        const _p$70 = "";
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_empty, "value", _p$70);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "append", [v_empty]);
        const v_matches = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "matchingCreatorBooks"), [v_imported, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "agents")]);
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_matches);
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$37 = 0;
        while (true) {
          const _ = _tmp$37;
          if (_ < _bind$7) {
            const item_69241 = _bind$8[_];
            const _tmp$38 = v_el.val;
            const _p$71 = "option";
            const _p$72 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_69241, "name"))} [${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_69241, "book_id"))}] · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_69241, "version"))} · workspace ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_69241, "workspace_id"))}`;
            const v_option = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$71, _p$72]);
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(item_69241, "workspace_id"));
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "append", [v_option]);
            _tmp$37 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(v_pending_import, "workspace"));
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")));
        const _p$71 = "change";
        const _p$72 = () => {
          const _p$73 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_epoch, v_render_epoch.val);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$73)) {
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "chooseImportBook", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "value")]);
          }
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "addEventListener", [_p$71, _p$72]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_label, "append", [v_select]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_portable_area, "append", [v_label]);
        const _p$73 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_matches, "length"));
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$73)) {
          const _tmp$38 = v_el.val;
          const _p$74 = "p";
          const _p$75 = "No exact ready Book matches. Install or repair the Book through the existing pack workflow, then reopen the builder or reselect this file.";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_portable_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$74, _p$75])]);
        }
        const _tmp$38 = v_el.val;
        const _p$74 = "p";
        const _p$75 = "Use imported definition replaces the current draft after rechecking the Book. Cancel keeps it unchanged. Save is an explicit later step.";
        const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$74, _p$75]);
        const _tmp$40 = v_button.val;
        const _p$76 = "Use imported definition";
        const _p$77 = () => {
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "useImportedCreator", []);
          return _M0FP36vectie14moondesk_2dweb6bridge7missing;
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_portable_area, "append", [_tmp$39, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$40, [_p$76, _p$77, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "loading"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => {
          const _p$78 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending_import, "workspace"));
          return _p$78;
        })])]);
      }
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_portable_area]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "storage_error"))) {
        const _tmp$27 = v_panel.val;
        const _tmp$28 = v_el.val;
        const _p$55 = "p";
        const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "storage_error");
        const _p$56 = "specialist-warning";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [_p$55, _tmp$29, _p$56])]);
      }
      const v_current = _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing")) ? _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft") : _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "imported_from"))) {
        const _tmp$27 = v_panel.val;
        const _tmp$28 = v_el.val;
        const _p$55 = "p";
        const _p$56 = `Imported from ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "imported_from"), "source_name"))} · original revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "imported_from"), "source_revision"))} · source ID ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "imported_from"), "source_id"))}. Unverified file provenance; this creator has an independent local identity and uses the selected installed Book.`;
        const _p$57 = "specialist-import-source";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [_p$55, _p$56, _p$57])]);
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "variant"))) {
        const v_lineage = _M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "variant");
        const _p$55 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "imported_from"));
        const v_saved_source = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$55, () => {
          const _tmp$27 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
          const _p$56 = (v_record) => {
            const _p$57 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_lineage, "source_id"));
            return _p$57;
          };
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "find", [_p$56]);
        });
        const _tmp$27 = v_panel.val;
        const _tmp$28 = v_el.val;
        const _p$56 = "p";
        const _p$57 = `Variant of ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lineage, "source_name"))} · saved revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lineage, "source_revision"))} · source ID ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lineage, "source_id"))}. The copied brief, task form, stages and reference selections are independent. Knowledge files remain live.`;
        const _p$58 = "specialist-variant-lineage";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [_p$56, _p$57, _p$58])]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_saved_source, () => {
          const _p$59 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_saved_source, "revision"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_lineage, "source_revision"));
          return _p$59;
        }))) {
          const _tmp$29 = v_panel.val;
          const _tmp$30 = v_el.val;
          const _p$59 = "p";
          const _p$60 = `The saved source is now revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_saved_source, "revision"))}. This variant keeps its copied revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_lineage, "source_revision"))}; it is not automatically refreshed.`;
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$59, _p$60])]);
        } else {
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_current, "imported_from"))) {
            const _tmp$29 = v_panel.val;
            const _tmp$30 = v_el.val;
            const _p$59 = "p";
            const _p$60 = "This variant lineage came from an imported file. It is not linked to a local saved creator.";
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$59, _p$60])]);
          } else {
            const _p$59 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_saved_source);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$59)) {
              const _tmp$29 = v_panel.val;
              const _tmp$30 = v_el.val;
              const _p$60 = "p";
              const _p$61 = "The saved source is no longer in this library. Its lineage is retained in this variant.";
              _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$29, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$60, _p$61])]);
            }
          }
        }
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"))) {
        const group_71872 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement");
        const v_source = _M0FP36vectie14moondesk_2dweb6bridge3get(group_71872, "source");
        const v_observation = _M0FP36vectie14moondesk_2dweb6bridge3get(group_71872, "observation");
        const v_files = _M0FP36vectie14moondesk_2dweb6bridge3get(group_71872, "files");
        const v_number = _M0FP36vectie14moondesk_2dweb6bridge3get(group_71872, "number");
        const _tmp$27 = v_el.val;
        const _p$55 = "section";
        const _p$56 = "";
        const _p$57 = "specialist-task-refinement";
        const v_context = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [_p$55, _p$56, _p$57]);
        const _tmp$28 = v_el.val;
        const _p$58 = "h3";
        const _p$59 = `Improve creator from observation ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_number)}`;
        const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [_p$58, _p$59]);
        const _tmp$30 = v_el.val;
        const _p$60 = "p";
        const _p$61 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "name"))} [${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "id"))}] · captured revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "revision"))} · CSV row ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "row_number"))}`;
        const _tmp$31 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$60, _p$61]);
        const _tmp$32 = v_el.val;
        const _p$62 = "p";
        const _p$63 = "Write the concrete correction in Purpose below. It becomes an ordinary editable creator field in a new independent variant. The original creator and observation stay intact. Retrying alone does not establish improvement or accept Book knowledge.";
        const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$32, [_p$62, _p$63]);
        const _tmp$34 = v_el.val;
        const _p$64 = "h4";
        const _p$65 = "Exact captured task and inputs";
        const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$34, [_p$64, _p$65]);
        const _tmp$36 = v_el.val;
        const _p$66 = "pre";
        const _tmp$37 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$36, [_p$66, _M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "task")]);
        const _tmp$38 = v_el.val;
        const _p$67 = "pre";
        const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$67, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "inputs"), _M0FP36vectie14moondesk_2dweb6bridge11null__value, 2])]);
        const _tmp$40 = v_el.val;
        const _p$68 = "h4";
        const _p$69 = "Operator-observed response";
        const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$40, [_p$68, _p$69]);
        const _tmp$42 = v_el.val;
        const _p$70 = "pre";
        const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$42, [_p$70, _M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "output")]);
        const _tmp$44 = v_el.val;
        const _p$71 = "p";
        const _p$72 = "Operator notes";
        const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$44, [_p$71, _p$72]);
        const _tmp$46 = v_el.val;
        const _p$73 = "pre";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "append", [_tmp$29, _tmp$31, _tmp$33, _tmp$35, _tmp$37, _tmp$39, _tmp$41, _tmp$43, _tmp$45, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$46, [_p$73, _M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "notes")])]);
        const _tmp$47 = v_el.val;
        const _p$74 = "details";
        const v_original = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$47, [_p$74]);
        const _tmp$48 = v_el.val;
        const _p$75 = "summary";
        const _p$76 = "Review exact original creator and captured brief";
        const _tmp$49 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$48, [_p$75, _p$76]);
        const _tmp$50 = v_el.val;
        const _p$77 = "pre";
        const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$50, [_p$77, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_source, _M0FP36vectie14moondesk_2dweb6bridge11null__value, 2])]);
        const _tmp$52 = v_el.val;
        const _p$78 = "pre";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_original, "append", [_tmp$49, _tmp$51, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$52, [_p$78, _M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "brief")])]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "append", [v_original]);
        const _tmp$53 = v_el.val;
        const _p$79 = "p";
        const _p$80 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_files, "length"))} captured task-only file snapshot(s). Retry keeps this task text and these exact file contents, even if current CSV inputs or the reusable template changed. Book knowledge references remain live.`;
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$53, [_p$79, _p$80])]);
        const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_files);
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$54 = 0;
        while (true) {
          const _ = _tmp$54;
          if (_ < _bind$7) {
            const item_73220 = _bind$8[_];
            const _tmp$55 = v_el.val;
            const _p$81 = "h4";
            const _p$82 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_73220, "name"))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_73220, "bytes"))} UTF-8 bytes`;
            const _tmp$56 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$55, [_p$81, _p$82]);
            const _tmp$57 = v_el.val;
            const _p$83 = "pre";
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "append", [_tmp$56, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$57, [_p$83, _M0FP36vectie14moondesk_2dweb6bridge3get(item_73220, "content")])]);
            _tmp$54 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$81 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"));
        const v_is_saved = _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$81, () => {
          const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
          const _p$82 = (v_record) => {
            const _p$83 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_record]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created")]));
            return _p$83;
          };
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$55, "some", [_p$82]);
        });
        const _tmp$55 = v_button.val;
        const _p$82 = "Download original observations JSON";
        const _p$83 = () => {
          const _tmp$56 = v_controller.val;
          const _p$84 = "json";
          return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$56, "exportTaskResults", [_p$84, v_download]);
        };
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$55, [_p$82, _p$83, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))])]);
        const _tmp$56 = v_button.val;
        let _tmp$57;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_is_saved)) {
          const _p$84 = "Return to original observations";
          _tmp$57 = _p$84;
        } else {
          const _p$84 = "Discard unsaved correction and return to observations";
          _tmp$57 = _p$84;
        }
        const _tmp$58 = _tmp$57;
        const _p$84 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "returnToTaskObservations", []);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$56, [_tmp$58, _p$84, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")])]);
        const _tmp$59 = v_el.val;
        const _p$85 = "p";
        const _p$86 = "Close keeps this correction and its captured context in the current page session. Save specialist persists only the ordinary creator definition. Export the original observations before reload; refinement context and task files are not saved with the creator.";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_context, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$59, [_p$85, _p$86])]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_context]);
      }
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "editing"))) {
        const _tmp$27 = v_el.val;
        const _p$55 = "div";
        const _p$56 = "";
        const _p$57 = "specialist-definition";
        const v_definition = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$27, [_p$55, _p$56, _p$57]);
        const _tmp$28 = v_field.val;
        const _p$58 = "Name";
        const _p$59 = "name";
        const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [_p$58, _p$59, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "name")]);
        const _tmp$30 = v_field.val;
        let _tmp$31;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"))) {
          const _p$60 = "Purpose / concrete correction";
          _tmp$31 = _p$60;
        } else {
          const _p$60 = "Purpose";
          _tmp$31 = _p$60;
        }
        const _tmp$32 = _tmp$31;
        const _p$60 = "purpose";
        const _tmp$33 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_tmp$32, _p$60, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "purpose"), true]);
        const _tmp$34 = v_field.val;
        const _p$61 = "Representative example";
        const _p$62 = "example";
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_definition, "append", [_tmp$29, _tmp$33, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$34, [_p$61, _p$62, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "example"), true])]);
        const _tmp$35 = v_panel.val;
        const _tmp$36 = v_el.val;
        const _p$63 = "h3";
        const _p$64 = "1 · Define the work";
        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$36, [_p$63, _p$64]), v_definition]);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition"))) {
          const v_stages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
          v_stages.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition"), "stages");
          const _tmp$37 = v_panel.val;
          const _tmp$38 = v_el.val;
          const _p$65 = "h3";
          const _p$66 = "2 · Compose ordered specialist stages";
          const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$65, _p$66]);
          const _tmp$40 = v_el.val;
          const _p$67 = "p";
          const _p$68 = "Choose 2–4 saved single-stage specialists from the same Book and version. Their saved briefs are copied as revision snapshots. The configured assistant applies these stages within one conversation.";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$37, "append", [_tmp$39, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$40, [_p$67, _p$68])]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book"))) {
            const _tmp$41 = v_panel.val;
            const _tmp$42 = v_el.val;
            const _p$69 = "p";
            const _p$70 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book"), "name"))} [${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book"), "book_id"))}] · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book"), "version"))}`;
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$41, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$42, [_p$69, _p$70])]);
          }
          const _tmp$41 = v_el.val;
          const _p$69 = "label";
          const _p$70 = "Saved source specialist";
          const _p$71 = "specialist-field";
          const v_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$41, [_p$69, _p$70, _p$71]);
          const _tmp$42 = v_el.val;
          const _p$72 = "select";
          const v_select = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$42, [_p$72]);
          const _p$73 = "stage-source";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "name", _p$73);
          const _tmp$43 = v_el.val;
          const _p$74 = "option";
          const _p$75 = "Choose a saved specialist";
          const v_empty = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$43, [_p$74, _p$75]);
          const _p$76 = "";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_empty, "value", _p$76);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "append", [v_empty]);
          const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
          const _p$77 = (v_item) => {
            const _p$78 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "composition"));
            return _p$78;
          };
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$44, "filter", [_p$77]));
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$45 = 0;
          while (true) {
            const _ = _tmp$45;
            if (_ < _bind$7) {
              const item_75336 = _bind$8[_];
              const _tmp$46 = v_el.val;
              const _p$78 = "option";
              const _p$79 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_75336, "name"))} · revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_75336, "revision"))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_75336, "book"), "name"))} ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(item_75336, "book"), "version"))}`;
              const v_option = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$46, [_p$78, _p$79]);
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(item_75336, "id"));
              const _tmp$47 = v_stages.val;
              const _p$80 = (v_stage) => {
                const _p$81 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "source"), "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_75336, "id"));
                return _p$81;
              };
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$47, "some", [_p$80]), () => {
                const _p$81 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stages.val, "length"), 0, ">");
                return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$81, () => {
                  const _p$82 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "sameCompositionBook"), [_M0FP36vectie14moondesk_2dweb6bridge3get(item_75336, "book"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book")]));
                  return _p$82;
                });
              }));
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "append", [v_option]);
              _tmp$45 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "loading"), () => {
            const _p$78 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stages.val, "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "maxCompositionStages"), ">=");
            return _p$78;
          }));
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_label, "append", [v_select]);
          const _tmp$46 = v_panel.val;
          const _tmp$47 = v_button.val;
          const _p$78 = "Add stage";
          const _p$79 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "addStage", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "value")]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$46, "append", [v_label, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$47, [_p$78, _p$79, _M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "disabled")])]);
          const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
          const _p$80 = (v_item) => {
            const _p$81 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "composition"));
            return _p$81;
          };
          const _p$81 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$48, "some", [_p$80]));
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$81)) {
            const _tmp$49 = v_panel.val;
            const _tmp$50 = v_el.val;
            const _p$82 = "p";
            const _p$83 = "Create and save two single-stage specialists first, then return to compose them.";
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$49, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$50, [_p$82, _p$83])]);
          }
          const _tmp$49 = v_stages.val;
          const _p$82 = (v_stage, v_index) => {
            const _tmp$50 = v_el.val;
            const _p$83 = "section";
            const _p$84 = "";
            const _p$85 = "specialist-stage";
            const v_card = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$50, [_p$83, _p$84, _p$85]);
            const _tmp$51 = v_el.val;
            const _p$86 = "h4";
            const _p$87 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "source"), "name"))} · source revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "source"), "revision"))}`;
            const _tmp$52 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$51, [_p$86, _p$87]);
            const _tmp$53 = v_el.val;
            const _p$88 = "p";
            const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$53, [_p$88, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "source"), "purpose")]);
            const _tmp$55 = v_el.val;
            const _p$89 = "p";
            const _tmp$56 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "source"), "knowledge_paths");
            const _p$90 = ", ";
            const _p$91 = `Knowledge: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$56, "join", [_p$90]), () => {
              const _p$92 = "No additional files";
              return _p$92;
            }))}`;
            const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$55, [_p$89, _p$91]);
            const _tmp$58 = v_field.val;
            const _p$92 = `Stage ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1))} required output / handoff`;
            const _p$93 = `handoff-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
            const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "handoff");
            const _p$94 = (v_value) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "editHandoff", [v_index, v_value]);
            const _tmp$60 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$58, [_p$92, _p$93, _tmp$59, true, _p$94]);
            const _tmp$61 = v_button.val;
            const _p$95 = `Move stage ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1))} up`;
            const _p$96 = () => {
              const _tmp$62 = v_controller.val;
              const _p$97 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
              return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$62, "moveStage", [v_index, _p$97]);
            };
            const _p$97 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_index, 0);
            const _tmp$62 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$61, [_p$95, _p$96, _p$97]);
            const _tmp$63 = v_button.val;
            const _p$98 = `Move stage ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1))} down`;
            const _p$99 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "moveStage", [v_index, 1]);
            const _p$100 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stages.val, "length")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
            const _p$101 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_index, _p$100);
            const _tmp$64 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$63, [_p$98, _p$99, _p$101]);
            const _tmp$65 = v_button.val;
            const _p$102 = `Remove stage ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1))}`;
            const _p$103 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "removeStage", [v_index]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [_tmp$52, _tmp$54, _tmp$57, _tmp$60, _tmp$62, _tmp$64, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$65, [_p$102, _p$103])]);
            const _tmp$66 = v_el.val;
            const _p$104 = "label";
            const _p$105 = `Replacement for stage ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1))}`;
            const _p$106 = "specialist-field";
            const v_replacement_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$66, [_p$104, _p$105, _p$106]);
            const _tmp$67 = v_el.val;
            const _p$107 = "select";
            const v_replacement_select = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$67, [_p$107]);
            const _p$108 = `stage-replacement-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_index)}`;
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_replacement_select, "name", _p$108);
            const _tmp$68 = v_el.val;
            const _p$109 = "option";
            const _p$110 = "Choose a saved replacement";
            const v_placeholder = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$68, [_p$109, _p$110]);
            const _p$111 = "";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_placeholder, "value", _p$111);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_replacement_select, "append", [v_placeholder]);
            const _tmp$69 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
            const _p$112 = (v_item) => {
              const _p$113 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_item, "composition"));
              return _p$113;
            };
            const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$69, "filter", [_p$112]));
            const _bind$10 = _bind$9.len;
            const _bind$11 = _bind$9.buf;
            let _tmp$70 = 0;
            while (true) {
              const _ = _tmp$70;
              if (_ < _bind$10) {
                const item_77295 = _bind$11[_];
                const _tmp$71 = v_el.val;
                const _p$113 = "option";
                const _p$114 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_77295, "name"))} · revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_77295, "revision"))}`;
                const v_option = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$71, [_p$113, _p$114]);
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(item_77295, "id"));
                const _p$115 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "sameCompositionBook"), [_M0FP36vectie14moondesk_2dweb6bridge3get(item_77295, "book"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book")]));
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$115, () => {
                  const _tmp$72 = v_stages.val;
                  const _p$116 = (v_other, v_position) => {
                    const _p$117 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_position, v_index);
                    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$117, () => {
                      const _p$118 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_other, "source"), "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(item_77295, "id"));
                      return _p$118;
                    });
                  };
                  return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$72, "some", [_p$116]);
                }), () => {
                  const _p$116 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [item_77295]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "source")]));
                  return _p$116;
                }));
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_replacement_select, "append", [v_option]);
                _tmp$70 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _tmp$71 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
            const _p$113 = (v_source) => {
              const _p$114 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "source"), "id"));
              return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$114, () => {
                const _p$115 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source, "composition"));
                return _p$115;
              });
            };
            const v_saved_source = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$71, "find", [_p$113]);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_saved_source, () => {
              const _p$114 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_saved_source]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "source")]));
              return _p$114;
            }))) {
              const _tmp$72 = v_el.val;
              const _p$114 = "p";
              const _p$115 = `This library also has ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_saved_source, "name"))} · revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_saved_source, "revision"))}. The stage keeps its current snapshot until you review and apply a replacement.`;
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$72, [_p$114, _p$115])]);
            }
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_replacement_select, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "loading"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading")));
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_replacement_label, "append", [v_replacement_select]);
            const _tmp$72 = v_button.val;
            const _p$114 = `Review replacement for stage ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1))}`;
            const _p$115 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "previewStageReplacement", [v_index, _M0FP36vectie14moondesk_2dweb6bridge3get(v_replacement_select, "value")]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_card, "append", [v_replacement_label, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$72, [_p$114, _p$115, _M0FP36vectie14moondesk_2dweb6bridge3get(v_replacement_select, "disabled")])]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_card]);
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$49, "forEach", [_p$82]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "stageReplacement"))) {
            const v_pending = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "stageReplacement");
            const v_previous = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "composition"), "stages"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending, "index")));
            const v_replacement = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending, "candidate"), "composition"), "stages"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending, "index")));
            const _tmp$50 = v_el.val;
            const _p$83 = "section";
            const _p$84 = "";
            const _p$85 = "specialist-stage-replacement";
            const v_comparison = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$50, [_p$83, _p$84, _p$85]);
            const _tmp$51 = v_el.val;
            const _p$86 = "h3";
            const _p$87 = `Compare replacement for stage ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_pending, "index"), 1))}`;
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_comparison, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$51, [_p$86, _p$87])]);
            const _p$88 = "Current stage snapshot";
            const _tmp$52 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$88, v_previous]);
            const _p$89 = "Proposed saved snapshot";
            const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$52, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$89, v_replacement])]));
            const _bind$10 = _bind$9.len;
            const _bind$11 = _bind$9.buf;
            let _tmp$53 = 0;
            while (true) {
              const _ = _tmp$53;
              if (_ < _bind$10) {
                const item_78970 = _bind$11[_];
                const v_label$2 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_78970, "0");
                const v_stage = _M0FP36vectie14moondesk_2dweb6bridge3get(item_78970, "1");
                const v_source = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
                v_source.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "source");
                const _tmp$54 = v_el.val;
                const _p$90 = "h4";
                const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$54, [_p$90, v_label$2]);
                const _tmp$56 = v_el.val;
                const _p$91 = "pre";
                const _p$92 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source.val, "name"))} [${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source.val, "id"))}] · revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source.val, "revision"))}`;
                const _p$93 = `MoonBook: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source.val, "book"), "name"))} [${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source.val, "book"), "book_id"))}] · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source.val, "book"), "version"))} · workspace ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source.val, "book"), "workspace_id"))}`;
                const _p$94 = `Purpose:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source.val, "purpose"))}`;
                const _p$95 = `Representative example (context only):\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_source.val, "example"))}`;
                const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source.val, "capabilities");
                const _p$96 = ", ";
                const _p$97 = `Preferred capabilities: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$57, "join", [_p$96]), () => {
                  const _p$98 = "Ordinary Book chat";
                  return _p$98;
                }))}`;
                const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_source.val, "knowledge_paths");
                const _p$98 = "\n";
                const _p$99 = `Knowledge references:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$58, "join", [_p$98]), () => {
                  const _p$100 = "(None selected)";
                  return _p$100;
                }))}`;
                const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$92, _p$93, _p$94, _p$95, _p$97, _p$99]);
                const _p$100 = "\n\n";
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_comparison, "append", [_tmp$55, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$56, [_p$91, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$59, "join", [_p$100])])]);
                _tmp$53 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _tmp$54 = v_el.val;
            const _p$90 = "p";
            const _p$91 = "Position and required output / handoff are kept. Check whether this handoff still fits the replacement. Knowledge paths remain live references; source definitions and saved creators are unchanged until you explicitly save the revised creator.";
            const _tmp$55 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$54, [_p$90, _p$91]);
            const _tmp$56 = v_el.val;
            const _p$92 = "pre";
            const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$56, [_p$92, _M0FP36vectie14moondesk_2dweb6bridge3get(v_replacement, "handoff")]);
            const _tmp$58 = v_button.val;
            const _p$93 = "Apply stage replacement";
            const _p$94 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "applyStageReplacement", []);
            const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$58, [_p$93, _p$94, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "loading"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading"))]);
            const _tmp$60 = v_button.val;
            const _p$95 = "Cancel stage replacement";
            const _p$96 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "cancelStageReplacement", []);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_comparison, "append", [_tmp$55, _tmp$57, _tmp$59, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$60, [_p$95, _p$96])]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_comparison]);
          }
          const _tmp$50 = v_panel.val;
          const _tmp$51 = v_el.val;
          const _p$83 = "p";
          const _p$84 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "knowledge_paths"), "length"))}/20 combined knowledge references · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "capabilities"), "length"))}/16 preferred capabilities. References remain live; source brief revisions stay fixed until a stage is replaced.`;
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$50, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$51, [_p$83, _p$84])]);
        } else {
          const _tmp$37 = v_panel.val;
          const _tmp$38 = v_el.val;
          const _p$65 = "h3";
          const _p$66 = "2 · Choose Book knowledge and capabilities";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$37, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$65, _p$66])]);
          const _tmp$39 = v_el.val;
          const _p$67 = "label";
          const _p$68 = "MoonBook";
          const _p$69 = "specialist-field";
          const v_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$39, [_p$67, _p$68, _p$69]);
          const _tmp$40 = v_el.val;
          const _p$70 = "select";
          const v_select = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$40, [_p$70]);
          const _p$71 = "book";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "name", _p$71);
          const _tmp$41 = v_el.val;
          const _p$72 = "option";
          let _tmp$42;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "loading"))) {
            const _p$73 = "Loading MoonBooks…";
            _tmp$42 = _p$73;
          } else {
            const _p$73 = "Choose an installed MoonBook";
            _tmp$42 = _p$73;
          }
          const v_empty = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$41, [_p$72, _tmp$42]);
          const _p$73 = "";
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_empty, "value", _p$73);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "append", [v_empty]);
          const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "agents"));
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$43 = 0;
          while (true) {
            const _ = _tmp$43;
            if (_ < _bind$7) {
              const item_80932 = _bind$8[_];
              const _tmp$44 = v_el.val;
              const _p$74 = "option";
              const _p$75 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_80932, "name"))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_80932, "version"))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(item_80932, "status"))}`;
              const v_option = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$44, [_p$74, _p$75]);
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(item_80932, "workspace_id"));
              const _tmp$45 = _M0FP36vectie14moondesk_2dweb6bridge3get(item_80932, "status");
              const _p$76 = "ready";
              const _p$77 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$45, _p$76);
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "disabled", _p$77);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "append", [v_option]);
              _tmp$43 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "value", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book"), "workspace_id"), () => {
            const _p$74 = "";
            return _p$74;
          }));
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "disabled", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "loading"));
          const _p$74 = "change";
          const _p$75 = () => {
            const _p$76 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_epoch, v_render_epoch.val);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$76)) {
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "chooseBook", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "value")]);
            }
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "addEventListener", [_p$74, _p$75]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_label, "append", [v_select]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_label]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book"))) {
            const _tmp$44 = v_panel.val;
            const _tmp$45 = v_el.val;
            const _p$76 = "p";
            const _p$77 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book"), "name"))} [${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book"), "book_id"))}] · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "book"), "version"))}`;
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$44, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$45, [_p$76, _p$77])]);
            const _tmp$46 = v_el.val;
            const _p$78 = "fieldset";
            const v_capabilities = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$46, [_p$78]);
            const _tmp$47 = v_el.val;
            const _p$79 = "legend";
            const _p$80 = "Preferred capabilities (no additional permissions)";
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_capabilities, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$47, [_p$79, _p$80])]);
            const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "selectedAgent", []), "capabilities"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([])));
            const _bind$10 = _bind$9.len;
            const _bind$11 = _bind$9.buf;
            let _tmp$48 = 0;
            while (true) {
              const _ = _tmp$48;
              if (_ < _bind$10) {
                const item_81691 = _bind$11[_];
                const _tmp$49 = v_checkbox.val;
                const _tmp$50 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "capabilities"), "includes", [item_81691]);
                const _p$81 = (v_checked) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "toggleCapability", [item_81691, v_checked]);
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_capabilities, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$49, [item_81691, _tmp$50, _p$81])]);
                _tmp$48 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _tmp$49 = v_panel.val;
            const _tmp$50 = v_el.val;
            const _p$81 = "p";
            const _p$82 = "Choose wiki or raw knowledge references. Other Book context and existing runtime permissions still apply.";
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$49, "append", [v_capabilities, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$50, [_p$81, _p$82])]);
            const _tmp$51 = v_el.val;
            const _p$83 = "form";
            const v_form = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$51, [_p$83]);
            const _tmp$52 = v_el.val;
            const _p$84 = "label";
            const _p$85 = "Find knowledge";
            const _p$86 = "specialist-field";
            const v_search_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$52, [_p$84, _p$85, _p$86]);
            const _tmp$53 = v_el.val;
            const _p$87 = "input";
            const v_query = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$53, [_p$87]);
            const _p$88 = "knowledge-query";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_query, "name", _p$88);
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_query, "maxLength", 256);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_search_label, "append", [v_query]);
            const _tmp$54 = v_el.val;
            const _p$89 = "button";
            let _tmp$55;
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "searching"))) {
              const _p$90 = "Searching…";
              _tmp$55 = _p$90;
            } else {
              const _p$90 = "Search knowledge";
              _tmp$55 = _p$90;
            }
            const v_search = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$54, [_p$89, _tmp$55]);
            const _p$90 = "submit";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_search, "type", _p$90);
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_search, "disabled", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "searching"));
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_form, "append", [v_search_label, v_search]);
            const _p$91 = "submit";
            const _p$92 = (v_event) => {
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
              const _p$93 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_epoch, v_render_epoch.val);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$93)) {
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "search", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_query, "value")]);
              }
              return _M0FP36vectie14moondesk_2dweb6bridge7missing;
            };
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_form, "addEventListener", [_p$91, _p$92]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_form]);
            const _tmp$56 = v_unique.val;
            const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "knowledge_paths")]);
            const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge6global("Array");
            const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "hits");
            const _p$93 = (v_hit) => _M0FP36vectie14moondesk_2dweb6bridge3get(v_hit, "path");
            const v_choices = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$56, [_M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_tmp$57, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$58, "from", [_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$59, "map", [_p$93])])]))]);
            const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_choices);
            const _bind$13 = _bind$12.len;
            const _bind$14 = _bind$12.buf;
            let _tmp$60 = 0;
            while (true) {
              const _ = _tmp$60;
              if (_ < _bind$13) {
                const item_82719 = _bind$14[_];
                const _tmp$61 = v_panel.val;
                const _tmp$62 = v_checkbox.val;
                const _tmp$63 = _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "knowledge_paths"), "includes", [item_82719]);
                const _p$94 = (v_checked) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "toggleKnowledge", [item_82719, v_checked]);
                _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$61, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$62, [item_82719, _tmp$63, _p$94])]);
                _tmp$60 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
        }
        const _tmp$37 = v_el.val;
        const _p$65 = "details";
        const _p$66 = "";
        const _p$67 = "specialist-task-form";
        const v_task_form = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$37, [_p$65, _p$66, _p$67]);
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_task_form, "open", v_task_form_open);
        const _tmp$38 = v_el.val;
        const _p$68 = "summary";
        const _p$69 = "Reusable task form (optional)";
        const _tmp$39 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$68, _p$69]);
        const _tmp$40 = v_el.val;
        const _p$70 = "p";
        const _p$71 = "Keep the representative example above. Add a reusable template such as “Compare {{topic}} for {{audience}}”. Each field is required when using the creator for new work; up to 8 fields. Inputs are kept only until you reload or switch creators.";
        const _tmp$41 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$40, [_p$70, _p$71]);
        const _tmp$42 = v_field.val;
        const _p$72 = "Task template";
        const _p$73 = "task-template";
        const _tmp$43 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "draft"), "task_form"), "template"), () => {
          const _p$74 = "";
          return _p$74;
        });
        const _p$74 = (v_value) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "editTaskTemplate", [v_value]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_task_form, "append", [_tmp$39, _tmp$41, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$42, [_p$72, _p$73, _tmp$43, true, _p$74])]);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_task_form]);
        const _tmp$44 = v_button.val;
        let _tmp$45;
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"))) {
          const _p$75 = "Create revised specialist";
          _tmp$45 = _p$75;
        } else {
          const _p$75 = "Create specialist";
          _tmp$45 = _p$75;
        }
        const _tmp$46 = _tmp$45;
        const _p$75 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "create", []);
        v_create_control.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$44, [_tmp$46, _p$75]);
        v_create_control.val;
        _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_creation.val, []);
        _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_create_control.val]);
      } else {
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"))) {
          const _tmp$27 = v_panel.val;
          const _tmp$28 = v_el.val;
          const _p$55 = "h3";
          const _p$56 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "name"))} · revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "revision"))}`;
          const _tmp$29 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$28, [_p$55, _p$56]);
          const _tmp$30 = v_el.val;
          const _p$57 = "p";
          let _tmp$31;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"))) {
            const _p$58 = "3 · Retry the captured task, revise, then save";
            _tmp$31 = _p$58;
          } else {
            const _p$58 = "3 · Try the representative example, revise, then save";
            _tmp$31 = _p$58;
          }
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "append", [_tmp$29, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$30, [_p$57, _tmp$31])]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "composition"))) {
            const _tmp$32 = v_panel.val;
            const _tmp$33 = v_el.val;
            const _p$58 = "p";
            const _tmp$34 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "composition"), "stages"), "length"));
            const _tmp$35 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "composition"), "stages");
            const _p$59 = (v_stage) => {
              const _p$60 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "source"), "name"))} r${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage, "source"), "revision"))}`;
              return _p$60;
            };
            const _tmp$36 = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$35, "map", [_p$59]);
            const _p$60 = " → ";
            const _p$61 = `Composed from ${_tmp$34} saved specialist revisions, in order: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$36, "join", [_p$60]))}`;
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$32, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$33, [_p$58, _p$61])]);
          }
          const _tmp$32 = v_el.val;
          const _p$58 = "details";
          const v_details = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$32, [_p$58]);
          const _tmp$33 = v_el.val;
          const _p$59 = "summary";
          let _tmp$34;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"))) {
            const _p$60 = "Review the exact corrected brief for the same captured task";
            _tmp$34 = _p$60;
          } else {
            const _p$60 = "Review the exact brief";
            _tmp$34 = _p$60;
          }
          const v_summary = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$33, [_p$59, _tmp$34]);
          const _p$60 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"));
          const _p$61 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$60);
          _M0FP36vectie14moondesk_2dweb6bridge3put(v_details, "open", _p$61);
          const _tmp$35 = v_el.val;
          const _p$62 = "pre";
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_details, "append", [v_summary, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$35, [_p$62, _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")) ? _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"), "preview") : _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "taskBrief", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created")])])]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_details]);
          const _tmp$36 = v_panel.val;
          const _tmp$37 = v_el.val;
          const _p$63 = "p";
          const _p$64 = "Try in chat prepares a fresh conversation with the selected knowledge files. Review it and click Send to use your configured assistant. Preparation alone is not a completed trial.";
          _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$36, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$37, [_p$63, _p$64])]);
          const _tmp$38 = v_el.val;
          const _p$65 = "div";
          const _p$66 = "";
          const _p$67 = "specialist-actions";
          const v_actions = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$38, [_p$65, _p$66, _p$67]);
          const _tmp$39 = v_button.val;
          let _tmp$40;
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"))) {
            const _p$68 = "Preparing…";
            _tmp$40 = _p$68;
          } else {
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"))) {
              const _p$68 = "Prepare same captured task in chat";
              _tmp$40 = _p$68;
            } else {
              const _p$68 = "Try in chat";
              _tmp$40 = _p$68;
            }
          }
          const _tmp$41 = _tmp$40;
          const _p$68 = () => {
            _M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement")) ? _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "prepareRefinedTask", []) : _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "tryExample", []);
            return _M0FP36vectie14moondesk_2dweb6bridge7missing;
          };
          const _tmp$42 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$39, [_tmp$41, _p$68, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))]);
          const _tmp$43 = v_button.val;
          const _p$69 = "Revise";
          const _p$70 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "revise", []);
          const _tmp$44 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$43, [_p$69, _p$70, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")]);
          const _tmp$45 = v_button.val;
          const _p$71 = "Save specialist";
          const _p$72 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "save", []);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_actions, "append", [_tmp$42, _tmp$44, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$45, [_p$71, _p$72, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "importLoading")), () => {
            const _p$73 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "storage_error"));
            const _p$74 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$73);
            return _p$74;
          })])]);
          _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_actions]);
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "composition"), () => {
            const _p$73 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"));
            return _p$73;
          }))) {
            const _tmp$46 = v_el.val;
            const _p$73 = "section";
            const _p$74 = "";
            const _p$75 = "specialist-stage-journey";
            const v_area = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$46, [_p$73, _p$74, _p$75]);
            const _tmp$47 = v_el.val;
            const _p$76 = "h3";
            const _p$77 = "Work through stages";
            const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$47, [_p$76, _p$77]);
            const _tmp$49 = v_el.val;
            const _p$78 = "p";
            const _p$79 = "Prepare one specialist at a time, review its response in chat, and paste the handoff for the next specialist. This page keeps your task, file snapshots and recorded responses until you clear them, revise or switch creators, or reload.";
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_area, "append", [_tmp$48, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$49, [_p$78, _p$79])]);
            const v_run = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "stageJourney");
            const _p$80 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_run);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$80)) {
              const _tmp$50 = v_field.val;
              const _p$81 = "Task for these stages";
              const _p$82 = "stage-task";
              const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "stageTask"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "example"));
              const _p$83 = (v_value) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "editStageTask", [v_value]);
              const _tmp$52 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$50, [_p$81, _p$82, _tmp$51, true, _p$83]);
              const _tmp$53 = v_button.val;
              const _p$84 = "Start stage work";
              const _p$85 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "startStageJourney", []);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_area, "append", [_tmp$52, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$53, [_p$84, _p$85, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))])]);
            } else {
              const v_stage = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
              const _tmp$50 = v_el.val;
              const _p$81 = "pre";
              const _p$82 = `Task: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "task"))}`;
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$50, [_p$81, _p$82])]);
              const _tmp$51 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "creator"), "composition"), "stages");
              const _p$83 = (v_stage$2, v_index) => {
                const _tmp$52 = v_button.val;
                const _tmp$53 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1));
                const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage$2, "source"), "name"));
                let _tmp$55;
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "outputs"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)))) {
                  const _p$84 = " · response recorded";
                  _tmp$55 = _p$84;
                } else {
                  const _p$84 = "";
                  _tmp$55 = _p$84;
                }
                const _p$84 = `Stage ${_tmp$53}: ${_tmp$54}${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$55)}`;
                const _p$85 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "selectJourneyStage", [v_index]);
                return _M0FP36vectie14moondesk_2dweb6bridge4call(v_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$52, [_p$84, _p$85, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => {
                  const _p$86 = _M0FP36vectie14moondesk_2dweb6bridge7compare(v_index, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "outputs"), "length"), ">");
                  return _p$86;
                })])]);
              };
              _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$51, "forEach", [_p$83]);
              v_stage.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "creator"), "composition"), "stages"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "index")));
              const _tmp$52 = v_el.val;
              const _p$84 = "h4";
              const _p$85 = `Current stage ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "index"), 1))}: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage.val, "source"), "name"))} revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage.val, "source"), "revision"))}`;
              const _tmp$53 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$52, [_p$84, _p$85]);
              const _tmp$54 = v_el.val;
              const _p$86 = "pre";
              const _p$87 = `Required handoff: ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_stage.val, "handoff"))}`;
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_area, "append", [_tmp$53, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$54, [_p$86, _p$87])]);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "index"))) {
                const _tmp$55 = v_el.val;
                const _p$88 = "pre";
                const _tmp$56 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "outputs");
                const _p$89 = _M0FP36vectie14moondesk_2dweb6bridge6number(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "index")) - _M0FP36vectie14moondesk_2dweb6bridge6number(1);
                const _p$90 = `Incoming response:\n${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$56, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$89)))}`;
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$55, [_p$88, _p$90])]);
              }
              const _tmp$55 = v_button.val;
              const _p$88 = "Preview this stage";
              const _p$89 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "previewJourneyStage", []);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$55, [_p$88, _p$89, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")])]);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "preview"))) {
                const _tmp$56 = v_el.val;
                const _p$90 = "pre";
                const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$56, [_p$90, _M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "preview")]);
                const _tmp$58 = v_button.val;
                const _p$91 = "Prepare this stage in chat";
                const _p$92 = () => {
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "prepareJourneyStage", []);
                  return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                };
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_area, "append", [_tmp$57, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$58, [_p$91, _p$92, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")])]);
              }
              const _tmp$56 = v_field.val;
              const _p$90 = "Observed response to hand onward";
              const _p$91 = "stage-output";
              const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "outputs"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "index"))), () => {
                const _p$92 = "";
                return _p$92;
              });
              const _p$92 = () => _M0FP36vectie14moondesk_2dweb6bridge7missing;
              const v_output = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$56, [_p$90, _p$91, _tmp$57, true, _p$92]);
              const _p$93 = "textarea";
              _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge4call(v_output, "querySelector", [_p$93]), "disabled", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"));
              const _tmp$58 = v_button.val;
              const _p$94 = "Record stage response";
              const _p$95 = () => {
                const _tmp$59 = v_controller.val;
                const _p$96 = "textarea";
                return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$59, "recordStageOutput", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_output, "querySelector", [_p$96]), "value")]);
              };
              const _tmp$59 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$58, [_p$94, _p$95, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")]);
              const _tmp$60 = v_el.val;
              const _p$96 = "p";
              const _p$97 = "Recorded responses are supplied by you, not verified run receipts. Changing an earlier response clears later responses. Preparation still requires ordinary Send in chat.";
              const _tmp$61 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$60, [_p$96, _p$97]);
              const _tmp$62 = v_button.val;
              const _p$98 = "Clear stage work";
              const _p$99 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "finishStageJourney", []);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_area, "append", [v_output, _tmp$59, _tmp$61, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$62, [_p$98, _p$99, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")])]);
              const _p$100 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "outputs"), "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "creator"), "composition"), "stages"), "length"));
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$100)) {
                const _tmp$63 = v_el.val;
                const _p$101 = "h4";
                const _p$102 = "Final recorded output";
                const _tmp$64 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$63, [_p$101, _p$102]);
                const _tmp$65 = v_el.val;
                const _p$103 = "pre";
                const _tmp$66 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_run, "outputs");
                const _p$104 = -_M0FP36vectie14moondesk_2dweb6bridge6number(1);
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_area, "append", [_tmp$64, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$65, [_p$103, _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$66, "at", [_p$104])])]);
              }
            }
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_area]);
          }
          const _p$73 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "refinement"));
          if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$73)) {
            const _tmp$46 = v_el.val;
            const _p$74 = "section";
            const _p$75 = "";
            const _p$76 = "specialist-task-files";
            const v_files_area = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$46, [_p$74, _p$75, _p$76]);
            const _tmp$47 = v_el.val;
            const _p$77 = "h3";
            const _p$78 = "Files for this task only";
            const _tmp$48 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$47, [_p$77, _p$78]);
            const _tmp$49 = v_el.val;
            const _p$79 = "p";
            const _p$80 = "Add up to four local UTF-8 text files, at most 32 KiB each and 64 KiB together. Their text is included only in the exact brief prepared next. Review private data before ordinary Send. Files are not saved in the creator, exported with it or added to MoonBook.";
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_files_area, "append", [_tmp$48, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$49, [_p$79, _p$80])]);
            const _tmp$50 = v_el.val;
            const _p$81 = "label";
            let _tmp$51;
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))) {
              const _p$82 = "Reading task file…";
              _tmp$51 = _p$82;
            } else {
              const _p$82 = "Add task-only text file";
              _tmp$51 = _p$82;
            }
            const _tmp$52 = _tmp$51;
            const _p$82 = "specialist-field";
            const v_file_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$50, [_p$81, _tmp$52, _p$82]);
            const _tmp$53 = v_el.val;
            const _p$83 = "input";
            const v_task_file = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$53, [_p$83]);
            const _p$84 = "file";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_task_file, "type", _p$84);
            const _p$85 = "task-text-file";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_task_file, "name", _p$85);
            const _p$86 = ".txt,.md,.csv,.json,text/plain,text/markdown,text/csv,application/json";
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_task_file, "accept", _p$86);
            _M0FP36vectie14moondesk_2dweb6bridge3put(v_task_file, "disabled", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"));
            const _p$87 = "change";
            const _p$88 = () => {
              const _p$89 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_epoch, v_render_epoch.val);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$89, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_task_file, "files"), _M0FP36vectie14moondesk_2dweb6bridge4text(0))))) {
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "addTaskFile", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_task_file, "files"), _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
              }
              return _M0FP36vectie14moondesk_2dweb6bridge7missing;
            };
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_task_file, "addEventListener", [_p$87, _p$88]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_file_label, "append", [v_task_file]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_files_area, "append", [v_file_label]);
            const _tmp$54 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFiles");
            const _p$89 = (v_file, v_index) => {
              const _tmp$55 = v_el.val;
              const _p$90 = "details";
              const v_detail = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$55, [_p$90]);
              const _tmp$56 = v_el.val;
              const _p$91 = "summary";
              const _p$92 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "name"))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "bytes"))} UTF-8 bytes`;
              const _tmp$57 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$56, [_p$91, _p$92]);
              const _tmp$58 = v_el.val;
              const _p$93 = "pre";
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_detail, "append", [_tmp$57, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$58, [_p$93, _M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "content")])]);
              const _tmp$59 = v_button.val;
              const _p$94 = `Remove task file ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_file, "name"))}`;
              const _p$95 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "removeTaskFile", [v_index]);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_files_area, "append", [v_detail, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$59, [_p$94, _p$95, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")])]);
              return _M0FP36vectie14moondesk_2dweb6bridge7missing;
            };
            _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$54, "forEach", [_p$89]);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFiles"), "length"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
              const _tmp$55 = v_button.val;
              const _p$90 = "Clear task files";
              const _p$91 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "clearTaskFiles", []);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_files_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$55, [_p$90, _p$91, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")])]);
            }
            const _tmp$55 = v_el.val;
            const _p$90 = "p";
            const _p$91 = "Close keeps completed reads in this page session; pending reads are cancelled. Files clear after successful chat preparation, switching/revising creators or reload. Add them again explicitly for another task.";
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_files_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$55, [_p$90, _p$91])]);
            _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_files_area]);
            if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "task_form"))) {
              const v_csv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
              const _tmp$56 = v_panel.val;
              const _tmp$57 = v_el.val;
              const _p$92 = "h3";
              const _p$93 = "Use creator for a new task";
              const _tmp$58 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$57, [_p$92, _p$93]);
              const _tmp$59 = v_el.val;
              const _p$94 = "p";
              const _p$95 = "Fill every input, then preview the full brief. This does not save inputs or change the creator revision. Ordinary Send in chat is still required.";
              _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$56, "append", [_tmp$58, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$59, [_p$94, _p$95])]);
              const _bind$6 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskInputKeys"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created"), "task_form"), "template")]));
              const _bind$7 = _bind$6.len;
              const _bind$8 = _bind$6.buf;
              let _tmp$60 = 0;
              while (true) {
                const _ = _tmp$60;
                if (_ < _bind$7) {
                  const item_89893 = _bind$8[_];
                  const _tmp$61 = v_field.val;
                  const _p$96 = "_";
                  const _p$97 = " ";
                  const _tmp$62 = _M0FP36vectie14moondesk_2dweb6bridge4call(item_89893, "replaceAll", [_p$96, _p$97]);
                  const _p$98 = `task-input-${_M0FP36vectie14moondesk_2dweb6bridge4text(item_89893)}`;
                  const _tmp$63 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskValues"), _M0FP36vectie14moondesk_2dweb6bridge4text(item_89893)), () => {
                    const _p$99 = "";
                    return _p$99;
                  });
                  const _p$99 = (v_value) => {
                    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "editTaskInput", [item_89893, v_value]))) {
                      _M0FP36vectie14moondesk_2dweb6bridge10method__if(v_task_preview_node.val, "remove", []);
                      v_task_preview_node.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
                      v_task_preview_node.val;
                      _M0FP36vectie14moondesk_2dweb6bridge3put(v_status.val, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_controller.val, "state"), "status"));
                    }
                    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                  };
                  const v_input = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$61, [_tmp$62, _p$98, _tmp$63, true, _p$99]);
                  const _p$100 = "textarea";
                  _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "querySelector", [_p$100]), "disabled", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"));
                  const _p$101 = "textarea";
                  _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "querySelector", [_p$101]), "maxLength", 4000);
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_input]);
                  _tmp$60 = _ + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              const _tmp$61 = v_panel.val;
              const _tmp$62 = v_button.val;
              const _p$96 = "Preview filled task";
              const _p$97 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "previewTask", []);
              _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$61, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$62, [_p$96, _p$97, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))])]);
              v_task_preview_node.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
              v_task_preview_node.val;
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskPreview"))) {
                const _tmp$63 = v_el.val;
                const _p$98 = "pre";
                const _tmp$64 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskPreview");
                const _p$99 = "specialist-task-preview";
                v_task_preview_node.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$63, [_p$98, _tmp$64, _p$99]);
                v_task_preview_node.val;
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_task_preview_node.val]);
              }
              const _tmp$63 = v_panel.val;
              const _tmp$64 = v_button.val;
              const _p$98 = "Prepare filled task in chat";
              const _p$99 = () => {
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "prepareTask", []);
                return _M0FP36vectie14moondesk_2dweb6bridge7missing;
              };
              _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$63, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$64, [_p$98, _p$99, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))])]);
              const _tmp$65 = v_el.val;
              const _p$100 = "section";
              const _p$101 = "";
              const _p$102 = "specialist-csv-tasks";
              const v_csv_area = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$65, [_p$100, _p$101, _p$102]);
              const _tmp$66 = v_el.val;
              const _p$103 = "h3";
              const _p$104 = "Use saved creator with spreadsheet rows";
              const _tmp$67 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$66, [_p$103, _p$104]);
              const _tmp$68 = v_el.val;
              const _p$105 = "p";
              const _p$106 = "Export a UTF-8 comma-separated CSV with a header and up to 100 task rows, 32 columns and 512 KiB. Map fields explicitly, inspect rows, then prepare one exact brief at a time. Cells stay literal text; formulas are not evaluated.";
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_tmp$67, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$68, [_p$105, _p$106])]);
              const _tmp$69 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
              const _p$107 = (v_record) => {
                const _p$108 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_record]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "created")]));
                return _p$108;
              };
              const v_saved_creator = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$69, "some", [_p$107]);
              const _p$108 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_saved_creator);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$108)) {
                const _tmp$70 = v_el.val;
                const _p$109 = "p";
                const _p$110 = "Save this creator revision before importing a CSV.";
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$70, [_p$109, _p$110])]);
              }
              const _tmp$70 = v_el.val;
              const _p$109 = "label";
              let _tmp$71;
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading"))) {
                const _p$110 = "Reading local CSV…";
                _tmp$71 = _p$110;
              } else {
                const _p$110 = "Import local CSV";
                _tmp$71 = _p$110;
              }
              const _tmp$72 = _tmp$71;
              const _p$110 = "specialist-field";
              const v_csv_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$70, [_p$109, _tmp$72, _p$110]);
              const _tmp$73 = v_el.val;
              const _p$111 = "input";
              const v_csv_file = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$73, [_p$111]);
              const _p$112 = "file";
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv_file, "type", _p$112);
              const _p$113 = "task-csv-file";
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv_file, "name", _p$113);
              const _p$114 = ".csv,text/csv";
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv_file, "accept", _p$114);
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_csv_file, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => {
                const _p$115 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_saved_creator);
                return _p$115;
              }));
              const _p$115 = "change";
              const _p$116 = () => {
                const _p$117 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_epoch, v_render_epoch.val);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$117, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv_file, "files"), _M0FP36vectie14moondesk_2dweb6bridge4text(0))))) {
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "importTaskCsv", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv_file, "files"), _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
                }
                return _M0FP36vectie14moondesk_2dweb6bridge7missing;
              };
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_file, "addEventListener", [_p$115, _p$116]);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_label, "append", [v_csv_file]);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [v_csv_label]);
              const _tmp$74 = v_el.val;
              const _p$117 = "label";
              const _p$118 = "Import local JSON Lines task records";
              const _p$119 = "specialist-field";
              const v_jsonl_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$74, [_p$117, _p$118, _p$119]);
              const _tmp$75 = v_el.val;
              const _p$120 = "input";
              const v_jsonl_file = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$75, [_p$120]);
              const _p$121 = "file";
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_jsonl_file, "type", _p$121);
              const _p$122 = "task-jsonl-file";
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_jsonl_file, "name", _p$122);
              const _p$123 = ".jsonl,.ndjson,application/x-ndjson";
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_jsonl_file, "accept", _p$123);
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_jsonl_file, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => {
                const _p$124 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_saved_creator);
                return _p$124;
              }));
              const _p$124 = "change";
              const _p$125 = () => {
                const _p$126 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_epoch, v_render_epoch.val);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$126, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_jsonl_file, "files"), _M0FP36vectie14moondesk_2dweb6bridge4text(0))))) {
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "importTaskJsonl", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_jsonl_file, "files"), _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
                }
                return _M0FP36vectie14moondesk_2dweb6bridge7missing;
              };
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_jsonl_file, "addEventListener", [_p$124, _p$125]);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_jsonl_label, "append", [v_jsonl_file]);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [v_jsonl_label]);
              const _tmp$76 = v_el.val;
              const _p$126 = "p";
              const _p$127 = "JSONL accepts up to 100 flat objects with the same 1–32 distinct fields and string values only, within 512 KiB. Numbers, booleans, null, arrays, nested objects, duplicate keys and blank lines require an explicit source correction. Field order may vary. Decoded strings become an ordinary editable CSV table; CSV row 2 corresponds to JSONL line 1. Checkpoints retain that table, not the original JSON file.";
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$76, [_p$126, _p$127])]);
              const _tmp$77 = v_el.val;
              const _p$128 = "p";
              const _p$129 = "Save a local task checkpoint before reloading to keep original CSV cells, mappings and applied corrections. The file contains task data and the creator definition: review private information before sharing. It excludes task-only files and run results. Restore requires this exact saved creator, then fresh inspection and selection.";
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$77, [_p$128, _p$129])]);
              const _tmp$78 = v_el.val;
              const _p$130 = "label";
              const _p$131 = "Restore local task checkpoint (replaces this batch after validation)";
              const _p$132 = "specialist-field";
              const v_checkpoint_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$78, [_p$130, _p$131, _p$132]);
              const _tmp$79 = v_el.val;
              const _p$133 = "input";
              const v_checkpoint_file = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$79, [_p$133]);
              const _p$134 = "file";
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_checkpoint_file, "type", _p$134);
              const _p$135 = "task-checkpoint-file";
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_checkpoint_file, "name", _p$135);
              const _p$136 = ".creator-tasks.json,application/json";
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_checkpoint_file, "accept", _p$136);
              _M0FP36vectie14moondesk_2dweb6bridge3put(v_checkpoint_file, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "loading")), () => {
                const _p$137 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_saved_creator);
                return _p$137;
              }), () => {
                const _p$137 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFiles"), "length"));
                const _p$138 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$137);
                return _p$138;
              }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")));
              const _p$137 = "change";
              const _p$138 = () => {
                const _p$139 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_epoch, v_render_epoch.val);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$139, () => _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_checkpoint_file, "files"), _M0FP36vectie14moondesk_2dweb6bridge4text(0))))) {
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "importTaskCheckpoint", [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_checkpoint_file, "files"), _M0FP36vectie14moondesk_2dweb6bridge4text(0))]);
                }
                return _M0FP36vectie14moondesk_2dweb6bridge7missing;
              };
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_checkpoint_file, "addEventListener", [_p$137, _p$138]);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_checkpoint_label, "append", [v_checkpoint_file]);
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [v_checkpoint_label]);
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFiles"), "length"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading")))) {
                const _tmp$80 = v_el.val;
                const _p$139 = "p";
                const _p$140 = "Clear task-only files before restoring, then add the intended files again.";
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$80, [_p$139, _p$140])]);
              }
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")))) {
                const _tmp$80 = v_button.val;
                const _p$139 = "Clear CSV tasks";
                const _p$140 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "clearTaskCsv", []);
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$80, [_p$139, _p$140, _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")])]);
              }
              v_csv.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csv");
              if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_csv.val)) {
                const v_direction = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
                const v_editor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
                const v_selected = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
                const _tmp$80 = v_button.val;
                const _p$139 = "Save task checkpoint to file";
                const _p$140 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "exportTaskCheckpoint", [v_download]);
                const _p$141 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor"));
                const _p$142 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$141);
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$80, [_p$139, _p$140, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$142, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))])]);
                const _tmp$81 = v_el.val;
                const _p$143 = "p";
                const _p$144 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "name"), () => {
                  const _p$145 = "Local CSV";
                  return _p$145;
                }))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "rows"), "length"))} task rows · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "creator"), "name"))} revision ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "creator"), "revision"))}. This batch keeps its imported creator and stage snapshots. Reference file contents remain live.`;
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$81, [_p$143, _p$144])]);
                const _tmp$82 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "records");
                const _p$145 = (v_record) => {
                  const _p$146 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(v_record, "id"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "creator"), "id"));
                  return _p$146;
                };
                const v_saved_source = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$82, "find", [_p$145]);
                const _p$146 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_saved_source);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$146, () => {
                  const _p$147 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_saved_source]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "creator")]));
                  return _p$147;
                }))) {
                  const _tmp$83 = v_el.val;
                  const _p$147 = "p";
                  const _p$148 = "The saved creator has changed or is no longer available. This batch still uses the imported revision; reopen the saved creator to start a new batch.";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$83, [_p$147, _p$148])]);
                }
                const _bind$9 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskInputKeys"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "creator"), "task_form"), "template")]));
                const _bind$10 = _bind$9.len;
                const _bind$11 = _bind$9.buf;
                let _tmp$83 = 0;
                while (true) {
                  const _ = _tmp$83;
                  if (_ < _bind$10) {
                    const item_95160 = _bind$11[_];
                    const _tmp$84 = v_el.val;
                    const _p$147 = "label";
                    const _p$148 = `Map ${_M0FP36vectie14moondesk_2dweb6bridge4text(item_95160)} to CSV column`;
                    const _p$149 = "specialist-field";
                    const v_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$84, [_p$147, _p$148, _p$149]);
                    const _tmp$85 = v_el.val;
                    const _p$150 = "select";
                    const v_select = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$85, [_p$150]);
                    const _p$151 = `csv-map-${_M0FP36vectie14moondesk_2dweb6bridge4text(item_95160)}`;
                    _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "name", _p$151);
                    const _tmp$86 = v_el.val;
                    const _p$152 = "option";
                    const _p$153 = "Choose a column";
                    const v_empty = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$86, [_p$152, _p$153]);
                    const _p$154 = "";
                    _M0FP36vectie14moondesk_2dweb6bridge3put(v_empty, "value", _p$154);
                    _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "append", [v_empty]);
                    const _tmp$87 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "headers");
                    const _p$155 = (v_header, v_index) => {
                      const _tmp$88 = v_el.val;
                      const _p$156 = "option";
                      const _p$157 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1))} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_header)}`;
                      const v_option = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$88, [_p$156, _p$157]);
                      _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [v_index]));
                      _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "append", [v_option]);
                      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                    };
                    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$87, "forEach", [_p$155]);
                    let _tmp$88;
                    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "hasOwn", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "mapping"), item_95160]))) {
                      _tmp$88 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("String"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "mapping"), _M0FP36vectie14moondesk_2dweb6bridge4text(item_95160))]);
                    } else {
                      const _p$156 = "";
                      _tmp$88 = _p$156;
                    }
                    _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "value", _tmp$88);
                    _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => {
                      const _p$156 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor"));
                      const _p$157 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$156);
                      return _p$157;
                    }), () => {
                      const _p$156 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "corrections")]), "length"));
                      const _p$157 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$156);
                      return _p$157;
                    }));
                    const _p$156 = "change";
                    const _p$157 = () => {
                      const _p$158 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_epoch, v_render_epoch.val);
                      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$158)) {
                        const _tmp$89 = v_controller.val;
                        let _tmp$90;
                        const _tmp$91 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "value");
                        const _p$159 = "";
                        const _p$160 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$91, _p$159);
                        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$160)) {
                          _tmp$90 = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
                        } else {
                          _tmp$90 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("Number"), [_M0FP36vectie14moondesk_2dweb6bridge3get(v_select, "value")]);
                        }
                        _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$89, "mapTaskCsv", [item_95160, _tmp$90]);
                      }
                      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                    };
                    _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "addEventListener", [_p$156, _p$157]);
                    _M0FP36vectie14moondesk_2dweb6bridge4call(v_label, "append", [v_select]);
                    _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [v_label]);
                    _tmp$83 = _ + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "corrections")]), "length"))) {
                  const _tmp$84 = v_el.val;
                  const _p$147 = "p";
                  const _p$148 = "Row corrections are attached to this mapping. Reset corrections before changing columns.";
                  const _tmp$85 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$84, [_p$147, _p$148]);
                  const _tmp$86 = v_button.val;
                  const _p$149 = "Reset all row corrections";
                  const _p$150 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "resetTaskCsvCorrections", []);
                  const _p$151 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor"));
                  const _p$152 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$151);
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_tmp$85, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$86, [_p$149, _p$150, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$152, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))])]);
                }
                const _tmp$84 = v_button.val;
                const _p$147 = "Inspect CSV tasks";
                const _p$148 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "inspectTaskCsv", []);
                const _p$149 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor"));
                const _p$150 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$149);
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$84, [_p$147, _p$148, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$150, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))])]);
                const v_exploration = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "exploreTaskRows"), [v_csv.val]);
                const v_view = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exploration, "options");
                const _p$151 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor"));
                const _p$152 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$151);
                const v_exploration_busy = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$152, () => {
                  const _p$153 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "resultEditor"));
                  const _p$154 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$153);
                  return _p$154;
                }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"));
                const _tmp$85 = v_el.val;
                const _p$153 = "section";
                const _p$154 = "";
                const _p$155 = "specialist-task-exploration";
                const v_exploration_area = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$85, [_p$153, _p$154, _p$155]);
                const _tmp$86 = v_el.val;
                const _p$156 = "h4";
                const _p$157 = "Explore task rows";
                const _tmp$87 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$86, [_p$156, _p$157]);
                const _tmp$88 = v_el.val;
                const _p$158 = "p";
                const _p$159 = "Search the current mapped input values as literal, case-insensitive text. Apply search, status and ordering together. This changes only the view. Unmapped cells, creator instructions, attached files and responses are not searched.";
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_exploration_area, "append", [_tmp$87, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$88, [_p$158, _p$159])]);
                const _tmp$89 = v_el.val;
                const _p$160 = "label";
                const _p$161 = "Literal task input search";
                const _p$162 = "specialist-field";
                const v_search_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$89, [_p$160, _p$161, _p$162]);
                const _tmp$90 = v_el.val;
                const _p$163 = "input";
                const v_search = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$90, [_p$163]);
                const _p$164 = "task-exploration-query";
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_search, "name", _p$164);
                const _p$165 = "search";
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_search, "type", _p$165);
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_search, "value", _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "query"));
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_search, "maxLength", 200);
                _M0FP36vectie14moondesk_2dweb6bridge3put(v_search, "disabled", v_exploration_busy);
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_search_label, "append", [v_search]);
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_exploration_area, "append", [v_search_label]);
                const _p$166 = (v_label_text, v_name, v_choices, v_value) => {
                  const _tmp$91 = v_el.val;
                  const _p$167 = "label";
                  const _p$168 = "specialist-field";
                  const v_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$91, [_p$167, v_label_text, _p$168]);
                  const _tmp$92 = v_el.val;
                  const _p$169 = "select";
                  const v_select = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$92, [_p$169]);
                  _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "name", v_name);
                  _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "disabled", v_exploration_busy);
                  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7entries(v_choices);
                  const _bind$13 = _bind$12.len;
                  const _bind$14 = _bind$12.buf;
                  let _tmp$93 = 0;
                  while (true) {
                    const _ = _tmp$93;
                    if (_ < _bind$13) {
                      const item_97762 = _bind$14[_];
                      const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_97762, "0");
                      const v_title = _M0FP36vectie14moondesk_2dweb6bridge3get(item_97762, "1");
                      const _tmp$94 = v_el.val;
                      const _p$170 = "option";
                      const v_option = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$94, [_p$170, v_title]);
                      _M0FP36vectie14moondesk_2dweb6bridge3put(v_option, "value", v_key);
                      _M0FP36vectie14moondesk_2dweb6bridge4call(v_select, "append", [v_option]);
                      _tmp$93 = _ + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _M0FP36vectie14moondesk_2dweb6bridge3put(v_select, "value", v_value);
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_label, "append", [v_select]);
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_exploration_area, "append", [v_label]);
                  return v_select;
                };
                const v_exploration_select = _p$166;
                const _tmp$91 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskInputKeys"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "creator"), "task_form"), "template")]);
                const _p$167 = (v_key) => _M0FP36vectie14moondesk_2dweb6bridge4list([v_key, v_key]);
                const v_input_choices = _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$91, "map", [_p$167]);
                const _p$168 = "Search input";
                const _p$169 = "task-exploration-field";
                const _p$170 = "";
                const _p$171 = "All mapped inputs";
                const v_search_field = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_exploration_select, [_p$168, _p$169, _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([_p$170, _p$171])]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_input_choices])])), _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "field")]);
                const _p$172 = "Task status";
                const _p$173 = "task-exploration-status";
                const v_filter = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_exploration_select, [_p$172, _p$173, _M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskExplorationStatuses"), _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "status")]);
                const _p$174 = "Order task rows by";
                const _p$175 = "task-exploration-sort";
                const _p$176 = "";
                const _p$177 = "Source row number";
                const v_order = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_exploration_select, [_p$174, _p$175, _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4list([_M0FP36vectie14moondesk_2dweb6bridge4list([_p$176, _p$177])]), _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [v_input_choices])])), _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "sort")]);
                const _p$178 = "Order direction";
                const _p$179 = "task-exploration-direction";
                const _p$180 = "asc";
                const _p$181 = "Ascending";
                const _tmp$92 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$180, _p$181]);
                const _p$182 = "desc";
                const _p$183 = "Descending";
                v_direction.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_exploration_select, [_p$178, _p$179, _M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$92, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$182, _p$183])]), _M0FP36vectie14moondesk_2dweb6bridge3get(v_view, "direction")]);
                const _p$184 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "exploreTaskCsv", [_M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "query", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_search, "value") }, { _0: "field", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_search_field, "value") }, { _0: "status", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_filter, "value") }, { _0: "sort", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_order, "value") }, { _0: "direction", _1: _M0FP36vectie14moondesk_2dweb6bridge3get(v_direction.val, "value") }], 5))]);
                const v_apply_exploration = _p$184;
                const _p$185 = "keydown";
                const _p$186 = (v_event) => {
                  const _p$187 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_epoch, v_render_epoch.val);
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$187, () => {
                    const _tmp$93 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_event, "key");
                    const _p$188 = "Enter";
                    const _p$189 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_tmp$93, _p$188);
                    return _p$189;
                  }), () => {
                    const _p$188 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(v_exploration_busy);
                    return _p$188;
                  }))) {
                    _M0FP36vectie14moondesk_2dweb6bridge4call(v_event, "preventDefault", []);
                    _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_apply_exploration, []);
                  }
                  return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                };
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_search, "addEventListener", [_p$185, _p$186]);
                const _tmp$93 = v_button.val;
                const _p$187 = "Apply task exploration";
                const _tmp$94 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$93, [_p$187, v_apply_exploration, v_exploration_busy]);
                const _tmp$95 = v_button.val;
                const _p$188 = "Reset task exploration";
                const _p$189 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "exploreTaskCsv", [_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "defaultTaskExploration")]);
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_exploration_area, "append", [_tmp$94, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$95, [_p$188, _p$189, v_exploration_busy])]);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_exploration, "inspected"))) {
                  const _tmp$96 = v_el.val;
                  const _p$190 = "p";
                  const _tmp$97 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_exploration, "entries"), "length"));
                  const _tmp$98 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_exploration, "total"));
                  const _tmp$99 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_exploration, "counts"), "ready"));
                  const _tmp$100 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exploration, "counts");
                  const _p$191 = "needs-correction";
                  const _p$192 = `Showing ${_tmp$97} of ${_tmp$98} tasks · ${_tmp$99} ready · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_tmp$100, _M0FP36vectie14moondesk_2dweb6bridge4text(_p$191)))} need correction · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_exploration, "counts"), "corrected"))} corrected · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_exploration, "counts"), "observed"))} with matching observations · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_exploration, "counts"), "unobserved"))} ready without matching observations · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_exploration, "counts"), "historical"))} with only historical observations. Counts describe the whole inspected batch.`;
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_exploration_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$96, [_p$190, _p$192])]);
                  const _p$193 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_exploration, "entries"), "length"));
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$193)) {
                    const _tmp$101 = v_el.val;
                    const _p$194 = "p";
                    const _p$195 = "No tasks match this exploration. Change the search/status or reset the view; no rows were removed.";
                    _M0FP36vectie14moondesk_2dweb6bridge4call(v_exploration_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$101, [_p$194, _p$195])]);
                  }
                } else {
                  const _tmp$96 = v_el.val;
                  const _p$190 = "p";
                  const _p$191 = "Inspect CSV tasks to populate this view. Earlier observation match status is not inferred from an uninspected batch.";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_exploration_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$96, [_p$190, _p$191])]);
                }
                const _tmp$96 = v_el.val;
                const _p$190 = "p";
                const _p$191 = "Observations are operator-entered responses, never verified completion. Field order is lexical, case-insensitive and independent of browser locale; numbers are text. Equal values keep source order. Applied exploration stays through Close in this page only; checkpoints and result exports always include their full original scope.";
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_exploration_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$96, [_p$190, _p$191])]);
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [v_exploration_area]);
                const _tmp$97 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_exploration, "entries");
                const _p$192 = (arg_0$2) => {
                  const v_row = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0$2, "row");
                  const v_index = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0$2, "index");
                  const v_matching = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0$2, "matching");
                  const v_historical = _M0FP36vectie14moondesk_2dweb6bridge3get(arg_0$2, "historical");
                  const _tmp$98 = v_el.val;
                  const _p$193 = "details";
                  const v_details$2 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$98, [_p$193]);
                  const _tmp$99 = v_el.val;
                  const _p$194 = "summary";
                  const _tmp$100 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "number"));
                  let _tmp$101;
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors"), "length"))) {
                    const _p$195 = "Needs correction";
                    _tmp$101 = _p$195;
                  } else {
                    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "corrected"), "length"))) {
                      const _p$195 = "Corrected task ready to select";
                      _tmp$101 = _p$195;
                    } else {
                      const _p$195 = "Ready to select";
                      _tmp$101 = _p$195;
                    }
                  }
                  const _p$195 = `CSV row ${_tmp$100} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$101)}`;
                  const v_summary$2 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$99, [_p$194, _p$195]);
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_details$2, "append", [v_summary$2]);
                  const _tmp$102 = v_el.val;
                  const _p$196 = "p";
                  const _p$197 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(v_matching)} matching observation(s) · ${_M0FP36vectie14moondesk_2dweb6bridge4text(v_historical)} historical observation(s).`;
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_details$2, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$102, [_p$196, _p$197])]);
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors"), "length"))) {
                    const _tmp$103 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors");
                    const _p$198 = (v_error) => {
                      const _tmp$104 = v_el.val;
                      const _p$199 = "p";
                      return _M0FP36vectie14moondesk_2dweb6bridge4call(v_details$2, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$104, [_p$199, v_error])]);
                    };
                    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$103, "forEach", [_p$198]);
                  } else {
                    const _tmp$103 = v_el.val;
                    const _p$198 = "pre";
                    _M0FP36vectie14moondesk_2dweb6bridge4call(v_details$2, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$103, [_p$198, _M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "task")])]);
                  }
                  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "corrected"));
                  const _bind$13 = _bind$12.len;
                  const _bind$14 = _bind$12.buf;
                  let _tmp$103 = 0;
                  while (true) {
                    const _ = _tmp$103;
                    if (_ < _bind$13) {
                      const item_101157 = _bind$14[_];
                      const _tmp$104 = v_el.val;
                      const _p$198 = "p";
                      const _p$199 = `Corrected ${_M0FP36vectie14moondesk_2dweb6bridge4text(item_101157)} · imported value:`;
                      const _tmp$105 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$104, [_p$198, _p$199]);
                      const _tmp$106 = v_el.val;
                      const _p$200 = "pre";
                      const _tmp$107 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$106, [_p$200, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "originalValues"), _M0FP36vectie14moondesk_2dweb6bridge4text(item_101157))])]);
                      const _tmp$108 = v_el.val;
                      const _p$201 = "p";
                      const _p$202 = "Task value:";
                      const _tmp$109 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$108, [_p$201, _p$202]);
                      const _tmp$110 = v_el.val;
                      const _p$203 = "pre";
                      _M0FP36vectie14moondesk_2dweb6bridge4call(v_details$2, "append", [_tmp$105, _tmp$107, _tmp$109, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$110, [_p$203, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "values"), _M0FP36vectie14moondesk_2dweb6bridge4text(item_101157))])]);
                      _tmp$103 = _ + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  const _p$198 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor"));
                  const _p$199 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$198);
                  const v_row_busy = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$199, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"));
                  const _tmp$104 = v_button.val;
                  const _p$200 = `Select CSV row ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "number"))}`;
                  const _p$201 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "selectTaskCsvRow", [v_index]);
                  const _p$202 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "errors"), "length"));
                  const _p$203 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$202);
                  const _tmp$105 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$104, [_p$200, _p$201, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$203, () => v_row_busy)]);
                  const _tmp$106 = v_button.val;
                  const _p$204 = `Edit task inputs for CSV row ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "number"))}`;
                  const _p$205 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "beginTaskCsvRowEdit", [v_index]);
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [v_details$2, _tmp$105, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$106, [_p$204, _p$205, _M0FP36vectie14moondesk_2dweb6bridge11alternative(v_row_busy, () => {
                    const _p$206 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "rows"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)), "cells"), "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "headers"), "length"));
                    return _p$206;
                  })])]);
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "corrected"), "length"))) {
                    const _tmp$107 = v_button.val;
                    const _p$206 = `Reset CSV row ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "number"))} corrections`;
                    const _p$207 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "resetTaskCsvRow", [v_index]);
                    _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$107, [_p$206, _p$207, v_row_busy])]);
                  }
                  const _p$206 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "rows"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)), "cells"), "length"), _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "headers"), "length"));
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$206)) {
                    const _tmp$107 = v_el.val;
                    const _p$207 = "p";
                    const _p$208 = `CSV row ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_row, "number"))} has a structural cell-count error. Correct the file and reimport; task input editing cannot discard extra cells or guess missing columns.`;
                    _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$107, [_p$207, _p$208])]);
                  }
                  return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                };
                _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$97, "forEach", [_p$192]);
                v_editor.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor");
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_editor.val)) {
                  const v_original = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "rows"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "index")));
                  const _tmp$98 = v_el.val;
                  const _p$193 = "h4";
                  const _p$194 = `Edit task inputs for CSV row ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "number"))}`;
                  const _tmp$99 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$98, [_p$193, _p$194]);
                  const _tmp$100 = v_el.val;
                  const _p$195 = "p";
                  const _p$196 = "These corrections apply only to this imported task. Blank or oversized inputs must be fixed before applying. The CSV file, saved creator, other rows and manual task form are unchanged.";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_tmp$99, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$100, [_p$195, _p$196])]);
                  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskInputKeys"), [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "creator"), "task_form"), "template")]));
                  const _bind$13 = _bind$12.len;
                  const _bind$14 = _bind$12.buf;
                  let _tmp$101 = 0;
                  while (true) {
                    const _ = _tmp$101;
                    if (_ < _bind$13) {
                      const item_102610 = _bind$14[_];
                      const _tmp$102 = v_el.val;
                      const _p$197 = "p";
                      const _p$198 = `${_M0FP36vectie14moondesk_2dweb6bridge4text(item_102610)} · imported from column ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "mapping"), _M0FP36vectie14moondesk_2dweb6bridge4text(item_102610)), 1))} (${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "headers"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "mapping"), _M0FP36vectie14moondesk_2dweb6bridge4text(item_102610)))))}):`;
                      const _tmp$103 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$102, [_p$197, _p$198]);
                      const _tmp$104 = v_el.val;
                      const _p$199 = "pre";
                      _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_tmp$103, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$104, [_p$199, _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_original, "cells"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "mapping"), _M0FP36vectie14moondesk_2dweb6bridge4text(item_102610))))])])]);
                      const _tmp$105 = v_field.val;
                      const _p$200 = "_";
                      const _p$201 = " ";
                      const _p$202 = `Corrected ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge4call(item_102610, "replaceAll", [_p$200, _p$201]))}`;
                      const _p$203 = `csv-row-input-${_M0FP36vectie14moondesk_2dweb6bridge4text(item_102610)}`;
                      const _tmp$106 = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_editor.val, "values"), _M0FP36vectie14moondesk_2dweb6bridge4text(item_102610));
                      const _p$204 = (v_value) => {
                        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "editTaskCsvRowInput", [item_102610, v_value]))) {
                          _M0FP36vectie14moondesk_2dweb6bridge3put(v_status.val, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_controller.val, "state"), "status"));
                        }
                        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                      };
                      const v_input = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$105, [_p$202, _p$203, _tmp$106, true, _p$204]);
                      const _p$205 = "textarea";
                      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "querySelector", [_p$205]), "maxLength", 4000);
                      const _p$206 = "textarea";
                      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "querySelector", [_p$206]), "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")));
                      _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [v_input]);
                      _tmp$101 = _ + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  const _tmp$102 = v_button.val;
                  const _p$197 = "Apply row corrections";
                  const _p$198 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "applyTaskCsvRowEdit", []);
                  const _tmp$103 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$102, [_p$197, _p$198, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))]);
                  const _tmp$104 = v_button.val;
                  const _p$199 = "Cancel row edit";
                  const _p$200 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "cancelTaskCsvRowEdit", []);
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_tmp$103, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$104, [_p$199, _p$200, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading"))])]);
                }
                v_selected.val = _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "inspected"), _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "selected")));
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_selected.val)) {
                  const _tmp$98 = v_el.val;
                  const _p$193 = "h4";
                  const _p$194 = `Exact brief for CSV row ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_selected.val, "number"))}`;
                  const _tmp$99 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$98, [_p$193, _p$194]);
                  const _tmp$100 = v_el.val;
                  const _p$195 = "pre";
                  const _tmp$101 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_selected.val, "brief");
                  const _p$196 = "specialist-csv-preview";
                  const _tmp$102 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$100, [_p$195, _tmp$101, _p$196]);
                  const _tmp$103 = v_button.val;
                  const _p$197 = "Prepare selected CSV task in chat";
                  const _p$198 = () => {
                    _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "prepareTaskCsvRow", []);
                    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                  };
                  const _tmp$104 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$103, [_p$197, _p$198, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))]);
                  const _tmp$105 = v_button.val;
                  const _p$199 = "Record an observed response for selected task";
                  const _p$200 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "beginTaskObservation", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "selected")]);
                  const _p$201 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "resultEditor"));
                  const _p$202 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$201);
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_tmp$99, _tmp$102, _tmp$104, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$105, [_p$199, _p$200, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$202, () => {
                    const _p$203 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor"));
                    const _p$204 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$203);
                    return _p$204;
                  }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))])]);
                }
                const _tmp$98 = v_el.val;
                const _p$193 = "h4";
                const _p$194 = "Collect creator task outputs";
                const _tmp$99 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$98, [_p$193, _p$194]);
                const _tmp$100 = v_el.val;
                const _p$195 = "p";
                const _p$196 = "Run tasks separately, then select a task and paste the actual response you observed. Each saved observation fixes its exact inputs and complete brief. Later input/file changes mark old observations as historical; they never move to a different task or imply successful completion. Up to 100 observations; multiple responses for one task stay separate.";
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_tmp$99, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$100, [_p$195, _p$196])]);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "resultEditor"))) {
                  const v_observation = _M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "resultEditor");
                  const _tmp$101 = v_el.val;
                  const _p$197 = "h4";
                  const _p$198 = `Observed response for CSV row ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "binding"), "row_number"))}`;
                  const _tmp$102 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$101, [_p$197, _p$198]);
                  const _tmp$103 = v_el.val;
                  const _p$199 = "pre";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_tmp$102, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$103, [_p$199, _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "binding"), "task")])]);
                  const _p$200 = "output";
                  const _p$201 = "Operator-observed response";
                  const _tmp$104 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$200, _p$201]);
                  const _p$202 = "notes";
                  const _p$203 = "Notes / what to do next";
                  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$104, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$202, _p$203])]));
                  const _bind$13 = _bind$12.len;
                  const _bind$14 = _bind$12.buf;
                  let _tmp$105 = 0;
                  while (true) {
                    const _ = _tmp$105;
                    if (_ < _bind$13) {
                      const item_104874 = _bind$14[_];
                      const v_key = _M0FP36vectie14moondesk_2dweb6bridge3get(item_104874, "0");
                      const v_label = _M0FP36vectie14moondesk_2dweb6bridge3get(item_104874, "1");
                      const _tmp$106 = v_field.val;
                      const _p$204 = `task-result-${_M0FP36vectie14moondesk_2dweb6bridge4text(v_key)}`;
                      const _tmp$107 = _M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, _M0FP36vectie14moondesk_2dweb6bridge4text(v_key));
                      const _p$205 = (v_value) => {
                        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "editTaskObservation", [v_key, v_value]))) {
                          _M0FP36vectie14moondesk_2dweb6bridge3put(v_status.val, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_controller.val, "state"), "status"));
                        }
                        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                      };
                      const v_input = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$106, [v_label, _p$204, _tmp$107, true, _p$205]);
                      const _p$206 = "textarea";
                      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "querySelector", [_p$206]), "maxLength", _M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(bindings, "taskResultLimits"), _M0FP36vectie14moondesk_2dweb6bridge4text(v_key)));
                      const _p$207 = "textarea";
                      _M0FP36vectie14moondesk_2dweb6bridge3put(_M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "querySelector", [_p$207]), "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")));
                      _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [v_input]);
                      _tmp$105 = _ + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  const _tmp$106 = v_button.val;
                  const _p$204 = "Save operator observation";
                  const _p$205 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "saveTaskObservation", []);
                  const _tmp$107 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$106, [_p$204, _p$205, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))]);
                  const _tmp$108 = v_button.val;
                  const _p$206 = "Cancel unfinished observation";
                  const _p$207 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "cancelTaskObservation", []);
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_tmp$107, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$108, [_p$206, _p$207, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading"))])]);
                }
                const v_matches = _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "taskObservationStatuses", []);
                const _tmp$101 = _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "observations"), () => _M0FP36vectie14moondesk_2dweb6bridge4list([]));
                const _p$197 = (v_observation, v_index) => {
                  const _tmp$102 = v_el.val;
                  const _p$198 = "details";
                  const v_details$2 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$102, [_p$198]);
                  const _tmp$103 = v_el.val;
                  const _p$199 = "summary";
                  const _tmp$104 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1));
                  const _tmp$105 = _M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "row_number"));
                  let _tmp$106;
                  if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_matches, _M0FP36vectie14moondesk_2dweb6bridge4text(v_index)))) {
                    const _p$200 = "Matches current task inputs";
                    _tmp$106 = _p$200;
                  } else {
                    const _p$200 = "Historical: task inputs or brief changed";
                    _tmp$106 = _p$200;
                  }
                  const _p$200 = `Observation ${_tmp$104} · CSV row ${_tmp$105} · ${_M0FP36vectie14moondesk_2dweb6bridge4text(_tmp$106)}`;
                  const _tmp$107 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$103, [_p$199, _p$200]);
                  const _tmp$108 = v_el.val;
                  const _p$201 = "p";
                  const _p$202 = "Exact captured task";
                  const _tmp$109 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$108, [_p$201, _p$202]);
                  const _tmp$110 = v_el.val;
                  const _p$203 = "pre";
                  const _tmp$111 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$110, [_p$203, _M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "task")]);
                  const _tmp$112 = v_el.val;
                  const _p$204 = "p";
                  const _p$205 = "Captured inputs";
                  const _tmp$113 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$112, [_p$204, _p$205]);
                  const _tmp$114 = v_el.val;
                  const _p$206 = "pre";
                  const _tmp$115 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$114, [_p$206, _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "inputs"), _M0FP36vectie14moondesk_2dweb6bridge11null__value, 2])]);
                  const _tmp$116 = v_el.val;
                  const _p$207 = "p";
                  const _p$208 = "Operator-entered response";
                  const _tmp$117 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$116, [_p$207, _p$208]);
                  const _tmp$118 = v_el.val;
                  const _p$209 = "pre";
                  const _tmp$119 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$118, [_p$209, _M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "output")]);
                  const _tmp$120 = v_el.val;
                  const _p$210 = "p";
                  const _p$211 = "Operator notes";
                  const _tmp$121 = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$120, [_p$210, _p$211]);
                  const _tmp$122 = v_el.val;
                  const _p$212 = "pre";
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_details$2, "append", [_tmp$107, _tmp$109, _tmp$111, _tmp$113, _tmp$115, _tmp$117, _tmp$119, _tmp$121, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$122, [_p$212, _M0FP36vectie14moondesk_2dweb6bridge3get(v_observation, "notes")])]);
                  const _tmp$123 = v_button.val;
                  const _p$213 = `Improve creator from observation ${_M0FP36vectie14moondesk_2dweb6bridge4text(_M0FP36vectie14moondesk_2dweb6bridge3add(v_index, 1))}`;
                  const _p$214 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "improveTaskCreator", [v_index]);
                  const _p$215 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "resultEditor"));
                  const _p$216 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$215);
                  _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [v_details$2, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$123, [_p$213, _p$214, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$216, () => {
                    const _p$217 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "editor"));
                    const _p$218 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$217);
                    return _p$218;
                  }), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))])]);
                  return _M0FP36vectie14moondesk_2dweb6bridge7missing;
                };
                _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$101, "forEach", [_p$197]);
                if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "observations"), "length"))) {
                  const _p$198 = "json";
                  const _p$199 = "Download exact task-results JSON";
                  const _tmp$102 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$198, _p$199]);
                  const _p$200 = "csv";
                  const _p$201 = "Download spreadsheet-safe task-results CSV";
                  const _tmp$103 = _M0FP36vectie14moondesk_2dweb6bridge4list([_p$200, _p$201]);
                  const _p$202 = "markdown";
                  const _p$203 = "Download task-results Markdown";
                  const _bind$12 = _M0FP36vectie14moondesk_2dweb6bridge7entries(_M0FP36vectie14moondesk_2dweb6bridge4list([_tmp$102, _tmp$103, _M0FP36vectie14moondesk_2dweb6bridge4list([_p$202, _p$203])]));
                  const _bind$13 = _bind$12.len;
                  const _bind$14 = _bind$12.buf;
                  let _tmp$104 = 0;
                  while (true) {
                    const _ = _tmp$104;
                    if (_ < _bind$13) {
                      const item_106681 = _bind$14[_];
                      const v_format = _M0FP36vectie14moondesk_2dweb6bridge3get(item_106681, "0");
                      const v_label = _M0FP36vectie14moondesk_2dweb6bridge3get(item_106681, "1");
                      const _tmp$105 = v_button.val;
                      const _p$204 = () => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "exportTaskResults", [v_format, v_download]);
                      const _p$205 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(v_csv.val, "resultEditor"));
                      const _p$206 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$205);
                      _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$105, [v_label, _p$204, _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_p$206, () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "preparing")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "csvLoading")), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "taskFileLoading"))])]);
                      _tmp$104 = _ + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                }
                const _tmp$102 = v_el.val;
                const _p$198 = "p";
                const _p$199 = "Download results before clearing tasks, importing another batch, revising/switching creator or reloading. Task checkpoints exclude these observations. Result JSON is an exact archive, not a resumable checkpoint. Results include captured complete briefs and selected task-file contents, so review private information before sharing. In spreadsheet-safe CSV, text cells are JSON strings: use JSON.parse to recover exact values.";
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$102, [_p$198, _p$199])]);
                const _tmp$103 = v_el.val;
                const _p$200 = "p";
                const _p$201 = "CSV data, applied corrections and pending row edits stay in this page session until cleared, reloaded, revised or another creator is selected. Close and return to continue. Editing or resetting a row clears the selected brief; apply, select and review again. Preparation uses the existing unsent-work guards; ordinary Send in chat is required for each task. No batch execution or completion tracking.";
                _M0FP36vectie14moondesk_2dweb6bridge4call(v_csv_area, "append", [_M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$103, [_p$200, _p$201])]);
              }
              _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_csv_area]);
            }
          }
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_status.val, "textContent", _M0FP36vectie14moondesk_2dweb6bridge3get(v_state, "status"));
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_panel.val, "append", [v_status.val]);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_focused_name)) {
        const _tmp$27 = v_panel.val;
        const _p$55 = `[name=\"${_M0FP36vectie14moondesk_2dweb6bridge4text(v_focused_name)}\"]`;
        _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "querySelector", [_p$55]), "focus", []);
      } else {
        const _tmp$27 = v_panel.val;
        const _p$55 = "button";
        _M0FP36vectie14moondesk_2dweb6bridge10method__if(_M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$27, "querySelector", [_p$55]), "focus", []);
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_render.val = _p$11;
    v_panel.val = _M0FP36vectie14moondesk_2dweb6bridge7missing;
    v_overlay.val = _M0FP36vectie14moondesk_2dweb6bridge7missing;
    v_return_focus.val = _M0FP36vectie14moondesk_2dweb6bridge7missing;
    v_app.val = _M0FP36vectie14moondesk_2dweb6bridge7missing;
    v_was_inert.val = _M0FP36vectie14moondesk_2dweb6bridge7missing;
    v_task_preview_node.val = _M0FP36vectie14moondesk_2dweb6bridge7missing;
    v_render_epoch.val = 0;
    const _p$12 = (v_tag, arg_1, arg_2) => {
      const v_value = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => {
        const _p$13 = "";
        return _p$13;
      });
      const v_class_name = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => {
        const _p$13 = "";
        return _p$13;
      });
      const v_node = _M0FP36vectie14moondesk_2dweb6bridge4call(v_doc, "createElement", [v_tag]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "textContent", v_value);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "className", v_class_name);
      return v_node;
    };
    v_el.val = _p$12;
    const _p$13 = (v_label, v_action, arg_2) => {
      const v_disabled = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_2, () => false);
      const v_epoch = v_render_epoch.val;
      const _tmp$2 = v_el.val;
      const _p$14 = "button";
      const _p$15 = "secondary-button";
      const v_node = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$14, v_label, _p$15]);
      const _p$16 = "button";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "type", _p$16);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_node, "disabled", v_disabled);
      const _p$17 = "click";
      const _p$18 = (v_event) => {
        const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_epoch, v_render_epoch.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$19)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_action, [v_event]);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_node, "addEventListener", [_p$17, _p$18]);
      return v_node;
    };
    v_button.val = _p$13;
    const _tmp$2 = v_el.val;
    const _p$14 = "p";
    const _p$15 = "";
    const _p$16 = "status-line";
    v_status.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$2, [_p$14, _p$15, _p$16]);
    const _tmp$3 = v_status.val;
    const _p$17 = "role";
    const _p$18 = "status";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$3, "setAttribute", [_p$17, _p$18]);
    const _tmp$4 = v_status.val;
    const _p$19 = "aria-live";
    const _p$20 = "polite";
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$4, "setAttribute", [_p$19, _p$20]);
    const _tmp$5 = v_create_specialist_controller.val;
    const object_62563 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Object"), "assign", [object_62563, v_options]);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_62563, "changed", v_render.val);
    v_controller.val = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$5, [object_62563]);
    v_create_control.val = _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    const _p$21 = () => {
      const v_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moondesk_2dweb6bridge7missing);
      v_state.val = _M0FP36vectie14moondesk_2dweb6bridge3get(v_controller.val, "state");
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_create_control.val)) {
        _M0FP36vectie14moondesk_2dweb6bridge3put(v_create_control.val, "disabled", _M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge11alternative(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "loading"), () => _M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "importLoading")), () => {
          const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "draft"), "name"), 100]));
          return _p$22;
        }), () => {
          const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "draft"), "purpose")]));
          return _p$22;
        }), () => {
          const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge6invoke(v_safe_text.val, [_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "draft"), "example")]));
          return _p$22;
        }), () => {
          const _p$22 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge3get(v_state.val, "draft"), "book"));
          return _p$22;
        }));
      }
      return _M0FP36vectie14moondesk_2dweb6bridge7missing;
    };
    v_sync_creation.val = _p$21;
    const _p$22 = (v_label_text, v_name, v_value, arg_3, arg_4) => {
      const v_multiline = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_3, () => false);
      const v_update = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_4, () => {
        const _p$23 = (v_value$2) => _M0FP36vectie14moondesk_2dweb6bridge4call(v_controller.val, "edit", [v_name, v_value$2]);
        return _p$23;
      });
      const v_epoch = v_render_epoch.val;
      const _tmp$6 = v_el.val;
      const _p$23 = "label";
      const _p$24 = "specialist-field";
      const v_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$23, v_label_text, _p$24]);
      const _tmp$7 = v_el.val;
      let _tmp$8;
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(v_multiline)) {
        const _p$25 = "textarea";
        _tmp$8 = _p$25;
      } else {
        const _p$25 = "input";
        _tmp$8 = _p$25;
      }
      const v_input = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_tmp$8]);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_input, "name", v_name);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_input, "value", v_value);
      let _tmp$9;
      const _p$25 = "name";
      const _p$26 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_name, _p$25);
      if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$26)) {
        _tmp$9 = 100;
      } else {
        const _p$27 = "handoff-";
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(v_name, "startsWith", [_p$27]))) {
          _tmp$9 = 2000;
        } else {
          _tmp$9 = v_max_text.val;
        }
      }
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_input, "maxLength", _tmp$9);
      const _p$27 = "input";
      const _p$28 = () => {
        const _p$29 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_epoch, v_render_epoch.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$29)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_update, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "value")]);
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_sync_creation.val, []);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "addEventListener", [_p$27, _p$28]);
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_label, "append", [v_input]);
      return v_label;
    };
    v_field.val = _p$22;
    const _p$23 = (v_label_text, v_checked, v_action) => {
      const v_epoch = v_render_epoch.val;
      const _tmp$6 = v_el.val;
      const _p$24 = "label";
      const _p$25 = "";
      const _p$26 = "specialist-choice";
      const v_label = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$6, [_p$24, _p$25, _p$26]);
      const _tmp$7 = v_el.val;
      const _p$27 = "input";
      const v_input = _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$7, [_p$27]);
      const _p$28 = "checkbox";
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_input, "type", _p$28);
      _M0FP36vectie14moondesk_2dweb6bridge3put(v_input, "checked", v_checked);
      const _p$29 = "change";
      const _p$30 = () => {
        const _p$31 = _M0FP36vectie14moondesk_2dweb6bridge5equal(v_epoch, v_render_epoch.val);
        if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$31)) {
          _M0FP36vectie14moondesk_2dweb6bridge6invoke(v_action, [_M0FP36vectie14moondesk_2dweb6bridge3get(v_input, "checked")]);
        }
        return _M0FP36vectie14moondesk_2dweb6bridge7missing;
      };
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_input, "addEventListener", [_p$29, _p$30]);
      const _tmp$8 = v_el.val;
      const _p$31 = "span";
      _M0FP36vectie14moondesk_2dweb6bridge4call(v_label, "append", [v_input, _M0FP36vectie14moondesk_2dweb6bridge6invoke(_tmp$8, [_p$31, v_label_text])]);
      return v_label;
    };
    v_checkbox.val = _p$23;
    const object_108203 = _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_108203, "controller", v_controller.val);
    _M0FP36vectie14moondesk_2dweb6bridge3put(object_108203, "scope", _M0FP36vectie14moondesk_2dweb6bridge3get(v_options, "scope"));
    const _tmp$6 = _M0FP36vectie14moondesk_2dweb6bridge6global("Object");
    const _p$24 = "panel";
    const _p$25 = () => v_panel.val;
    _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$6, "defineProperty", [object_108203, _p$24, _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "get", _1: _p$25 }, { _0: "configurable", _1: true }, { _0: "enumerable", _1: true }], 3))]);
    return object_108203;
  };
  v_mount_specialist_builder.val = _p$10;
  const _p$11 = "moondesk.specialist-presets.v1";
  const v_specialist_storage_key = _p$11;
  const _p$12 = (v_scope) => {
    const _p$13 = ":";
    return _M0FP36vectie14moondesk_2dweb6bridge3add(_M0FP36vectie14moondesk_2dweb6bridge3add(v_specialist_storage_key, _p$13), _M0FP36vectie14moondesk_2dweb6bridge6invoke(_M0FP36vectie14moondesk_2dweb6bridge6global("encodeURIComponent"), [v_scope]));
  };
  v_specialist_storage_key_for.val = _p$12;
  const _p$13 = "moondesk.specialist-preset.v1";
  v_contract.val = _p$13;
  v_max_records.val = 64;
  v_max_text.val = 8000;
  const _p$14 = (v_value) => _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "parse", [_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("JSON"), "stringify", [v_value])]);
  v_clone.val = _p$14;
  const _p$15 = (v_value) => {
    const _p$16 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_value);
    const _p$17 = "string";
    const _p$18 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$16, _p$17);
    if (_M0FP36vectie14moondesk_2dweb6bridge5truth(_p$18)) {
      return v_value;
    } else {
      const _p$19 = "";
      return _p$19;
    }
  };
  v_text.val = _p$15;
  const _p$16 = (v_values) => _M0FP36vectie14moondesk_2dweb6bridge4list(_M0FP36vectie14moondesk_2dweb6bridge6spread([_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moondesk_2dweb6bridge9construct(_M0FP36vectie14moondesk_2dweb6bridge6global("Set"), [v_values])])]));
  v_unique.val = _p$16;
  const _p$17 = () => {
    const _bind$3 = _M0FP36vectie14moondesk_2dweb6bridge7attempt(() => new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge6global("globalThis"), "localStorage")));
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    } else {
      return _M0FP36vectie14moondesk_2dweb6bridge11null__value;
    }
    return _M0FP36vectie14moondesk_2dweb6bridge7missing;
  };
  v_browser_storage.val = _p$17;
  const _p$18 = (v_value) => {
    const _p$19 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_value);
    const _p$20 = "string";
    const _p$21 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$19, _p$20);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$21, () => {
      const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "length"), 1024, "<=");
      return _p$22;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$22 = "^(wiki|raw)\\/";
      const _p$23 = "";
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$22, _p$23]), "test", [v_value]);
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$22 = "[\\\\\\x00-\\x1f\\x7f]";
      const _p$23 = "";
      const _p$24 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$22, _p$23]), "test", [v_value]));
      return _p$24;
    }), () => {
      const _p$22 = "/";
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "split", [_p$22]);
      const _p$23 = (v_part) => _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(v_part, () => {
        const _p$24 = ".";
        const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_part, _p$24);
        return _p$25;
      }), () => {
        const _p$24 = "..";
        const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5equal(v_part, _p$24);
        return _p$25;
      });
      return _M0FP36vectie14moondesk_2dweb6bridge4call(_tmp$2, "every", [_p$23]);
    });
  };
  v_safe_path.val = _p$18;
  const _p$19 = (v_value, arg_1) => {
    const v_max = _M0FP36vectie14moondesk_2dweb6bridge9defaulted(arg_1, () => v_max_text.val);
    const _p$20 = _M0FP36vectie14moondesk_2dweb6bridge4kind(v_value);
    const _p$21 = "string";
    const _p$22 = _M0FP36vectie14moondesk_2dweb6bridge5equal(_p$20, _p$21);
    return _M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_M0FP36vectie14moondesk_2dweb6bridge9and__then(_p$22, () => {
      const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(_M0FP36vectie14moondesk_2dweb6bridge4call(v_value, "trim", []), "length"), 0, ">");
      return _p$23;
    }), () => {
      const _p$23 = _M0FP36vectie14moondesk_2dweb6bridge7compare(_M0FP36vectie14moondesk_2dweb6bridge3get(v_value, "length"), v_max, "<=");
      return _p$23;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moondesk_2dweb6bridge6global("RegExp");
      const _p$23 = "[\\x00]";
      const _p$24 = "";
      const _p$25 = !_M0FP36vectie14moondesk_2dweb6bridge5truth(_M0FP36vectie14moondesk_2dweb6bridge4call(_M0FP36vectie14moondesk_2dweb6bridge9construct(_tmp$2, [_p$23, _p$24]), "test", [v_value]));
      return _p$25;
    });
  };
  v_safe_text.val = _p$19;
  v_mounted.val = _M0FP36vectie14moondesk_2dweb6bridge7missing;
  return _M0FP36vectie14moondesk_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "specialistStorageKey", _1: v_specialist_storage_key }, { _0: "specialistStorageKeyFor", _1: v_specialist_storage_key_for.val }, { _0: "specialistBrief", _1: v_specialist_brief.val }, { _0: "createSpecialistController", _1: v_create_specialist_controller.val }, { _0: "openSpecialistBuilder", _1: v_open_specialist_builder.val }, { _0: "receiveSpecialistSignal", _1: v_receive_specialist_signal.val }, { _0: "mountSpecialistBuilder", _1: v_mount_specialist_builder.val }], 7));
}

const deskModule = _M0FP36vectie14moondesk_2dweb23specialist__builder__js10initialize({"readTaskFile": deskImport0["readTaskFile"], "withTaskFiles": deskImport0["withTaskFiles"], "portableByteLimit": deskImport1["portableByteLimit"], "validImportSource": deskImport1["validImportSource"], "exportCreator": deskImport1["exportCreator"], "parseCreator": deskImport1["parseCreator"], "matchingCreatorBooks": deskImport1["matchingCreatorBooks"], "bindImportedCreator": deskImport1["bindImportedCreator"], "downloadCreator": deskImport1["downloadCreator"], "taskInputKeys": deskImport2["taskInputKeys"], "validTaskForm": deskImport2["validTaskForm"], "fillTaskForm": deskImport2["fillTaskForm"], "taskCsvLimits": deskImport3["taskCsvLimits"], "parseTaskCsv": deskImport3["parseTaskCsv"], "inspectTaskCsv": deskImport3["inspectTaskCsv"], "parseTaskJsonl": deskImport4["parseTaskJsonl"], "defaultTaskExploration": deskImport5["defaultTaskExploration"], "taskExplorationStatuses": deskImport5["taskExplorationStatuses"], "validateTaskExploration": deskImport5["validateTaskExploration"], "exploreTaskRows": deskImport5["exploreTaskRows"], "taskBatchByteLimit": deskImport6["taskBatchByteLimit"], "exportTaskBatch": deskImport6["exportTaskBatch"], "parseTaskBatch": deskImport6["parseTaskBatch"], "taskResultLimits": deskImport7["taskResultLimits"], "captureTaskObservation": deskImport7["captureTaskObservation"], "appendTaskObservation": deskImport7["appendTaskObservation"], "sameObservedTask": deskImport7["sameObservedTask"], "exportTaskResults": deskImport7["exportTaskResults"], "beginTaskRefinement": deskImport8["beginTaskRefinement"], "refinedTaskBrief": deskImport8["refinedTaskBrief"], "compositionContract": deskImport9["compositionContract"], "maxCompositionStages": deskImport9["maxCompositionStages"], "sameCompositionBook": deskImport9["sameCompositionBook"], "compositionSelections": deskImport9["compositionSelections"], "validComposition": deskImport9["validComposition"], "compositionInstructions": deskImport9["compositionInstructions"]});
export const specialistStorageKey = deskModule["specialistStorageKey"];
export const specialistStorageKeyFor = deskModule["specialistStorageKeyFor"];
export const specialistBrief = deskModule["specialistBrief"];
export const createSpecialistController = deskModule["createSpecialistController"];
export const openSpecialistBuilder = deskModule["openSpecialistBuilder"];
export const receiveSpecialistSignal = deskModule["receiveSpecialistSignal"];
export const mountSpecialistBuilder = deskModule["mountSpecialistBuilder"];
